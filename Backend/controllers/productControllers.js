const productModel=require("../models/productModel")
const slugify=require("slugify")
const fs=require('fs')

const createProductController=async (req,res)=>{
    try{
        const {name,description,price,quantity,category,}=req.fields
        const {photo} = req.files
        if(!name)
        {
            return res.status(400).send({Error:"Name is required"})
        }
        if(!description)
        {
            return res.status(400).send({Error:"Description is required"})
        }
        if(!price)
        {
            return res.status(400).send({Error:"Price is required"})
        }
        if(!quantity)
        {
            return res.status(400).send({Error:"Quantity is required"})
        }
        if(!category)
        {
            return res.status(400).send({Error:"Category is required"})
        }
        if(!photo && photo.size>100000)
        {
            return res.status(400).send({Error:"photo is required and It should be less than 1MB"})
        }
        const product=new productModel({...req.fields,slug:slugify(name)})
        if(photo)
        {
            product.photo.data=fs.readFileSync(photo.path)
            product.photo.contentType=photo.type
        }
        await product.save()
        res.status(200).send({
            success:true,
            message:"New product created successfully",
            product
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating new product"
        })
    }
}

const getAllProductsController = async (req,res) => {
    try{
        const products = await productModel.find({}).select("-photo").sort({ createdAt: -1 }).populate("category")
        res.status(200).send({
            success:true,
            total:products.length,
            message:"Got all products",
            products
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting all products"
        })
    }
}

const getSingleProductController = async (req,res) => {
    try{
       const product = await productModel.findOne({slug:req.params.slug}).select("-photo").populate("category")
       res.status(200).send({
            success:true,
            total:product.length,
            message:"Got single product",
            product
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting all product"
        })
    }
}

const getProductPhotoController = async (req,res)=>{
    try{
        let product = await productModel.findById(req.params.pid).select("photo")
        if(product.photo.data)
        {
            res.set("Content-type",product.photo.contentType)
            return res.status(200).send(product.photo.data)
        }
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting all products photo"
        })
    }
}

const updateProductController=async (req,res)=>{
    try{
        const {name,description,price,category,quantity}=req.fields
        const {photo}=req.files 
        if(!name)
        {
            res.status(404).send({Error:"Name is required"})
        }
        if(!description)
        {
            res.status(404).send({Error:"Description is required"})
        }
        if(!price)
        {
            res.status(404).send({Error:"Price is required"})
        }
        if(!category)
        {
            res.status(404).send({Error:"Category is required"})
        }
        if(!quantity)
        {
            res.status(404).send({Error:"Quantity is required"})
        }
        if(!photo)
        {
            res.status(404).send({Error:"Photo is required"})
        }
        const product=await productModel.findByIdAndUpdate(req.params.pid,{...req.fields,slug:slugify(name)},{new:true})
        if(photo)
        {
            product.photo.data=fs.readFileSync(photo.path)
            product.photo.contentType=photo.type
        }
        await product.save()
        res.status(200).send({
            success:true,
            message:"New product updated successfully",
            product
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in updating product",
            error
        })
    }
}

const deleteProductController = async (req,res) => {
    try{
        await productModel.findByIdAndDelete(req.params.id).select("-photo")
        res.status(200).send({
            success:true,
            message:"Product Deleted Successfully"
        })
    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while deleting all products photo"
        })
    }
}

const filterProductController=async (req,res)=>{
    try{
        const {checked}=req.body
        let args={}
        if(checked.length>0) args.category=checked
        const products=await productModel.find(args)
        res.status(200).send({
            success:true,
            products
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in filtering product",
            error
        })
    }
}

const searchProductController=async (req,res)=>{
    try{
        const result=await productModel.find({
            $or:[
                {name:{$regex:req.params.key}},
                {description:{$regex:req.params.key}}
            ]
        }).select("-photo")
        res.json(result)

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in searching product",
            error
        })
    }
}

module.exports = { createProductController , getAllProductsController , getSingleProductController , getProductPhotoController , deleteProductController , updateProductController , filterProductController , searchProductController  };
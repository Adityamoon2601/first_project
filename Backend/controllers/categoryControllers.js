const slugify = require('slugify')
const categoryModel = require('../models/categoryModel')

const createCategoryController = async (req,res) => {
    try{
        const {name}=req.body
        if(!name)
        {
            res.status(404).send({error:"Name is required!"})
        }
        let existingCategory = await categoryModel.findOne({name})
        if(existingCategory)
        {
            res.status(200).send({
                success:true,
                message:"Category already exists"
            })
        }
        let category = await new categoryModel({name,slug:slugify(name)}).save()
        res.status(201).send({
            success:true,
            message:"New category created successfully",
            category
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating new category",
            error
        })
    }
}
const getAllCategoriesController = async (req,res) => {
    try{
      let categories = await categoryModel.find({})
      res.status(200).send({
        success:true,
        message:"Got all categories",
        categories
      })
    }
    catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating new category",
            error
        })
    }

}

const getSingleCategoryController = async (req,res) => {
    try{
        const category = await categoryModel.findOne(req.params)
        res.status(200).send({
            success:true,
            message:"Got single category",
            category
        })
    }
    catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating new category",
            error
        })
    }
    
}

const updateCategoryController = async (req,res) => {
    try{
       const {name} = req.body
       const {id} = req.params
       const category = await categoryModel.findByIdAndUpdate(id,{name,slug:slugify(name)},
       {new:true})
       res.status(200).send({
        success:true,
        message:"Category updated successfully",
        category
       })
    }
     catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while updating the category",
            error
        })
    }
}

const deleteCategoryController = async (req,res) => {
    try{
        const {id} = req.params
        await categoryModel.findByIdAndDelete(id)
        res.status(200).send({
            success:true,
            message:"Category deleted successfully"
        })
    }
     catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while the deleting the category",
            error
        })
    }
}


module.exports = {createCategoryController,getAllCategoriesController,getSingleCategoryController,updateCategoryController,deleteCategoryController}
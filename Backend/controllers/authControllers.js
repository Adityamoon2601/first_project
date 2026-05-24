const { hashPassword , comparePassword } = require('../helper/authHelper')
const jwt = require('jsonwebtoken')
const authModel = require('../models/authModel')

const createUserController = async (req,res) => {
    try{
        const {name,email,password,phone,address,answer} = req.body
        if(!name)
        {
            res.status(404).send({error:"Name is required!"})
        }
        if(!email)
        {
            res.status(404).send({error:"Email is required!"})
        }
         if(!password)
        {
            res.status(404).send({error:"Password is required!"})
        }
        if(!phone)
        {
            res.status(404).send({error:"Phone is required!"})
        }
         if(!answer)
        {
            res.status(404).send({error:"Answer is required!"})
        }
        if(!address)
        {
            res.status(404).send({error:"Address is required!"})
        }
        const existingUser = await authModel.findOne({email})
        res.status(200).send({
            success:true,
            message:"Already an existing user please , SignIn"
        })
        const hashedPassword = await hashPassword(password)
        const user = await new authModel({name,email,password:hashedPassword,phone,address,answer}).save()
        res.status(201).send({
            success:true,
            message:"User created successfully",
            user
        })
    }
    catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in creating a user!"
        })
    }
}
const loginController = async (req,res) => {
    try{
        const {email,password} = req.body
        if(!email || !password)
        {
            res.status(404).send({
                success:false,
                message:"Email or Password is invalid!"
            })
        }
        const user = await authModel.findOne({email})
        if(!user)
        {
            res.status(404).send({
                success:false,
                message:"Email is not registered!"
            })
        }
        const match = await comparePassword(password,user.password)
        if(!match)
        {
            res.status(404).send({
                success:false,
                message:"Invalid Password!"
            })
        }
        let token = jwt.sign({_id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})
        res.status(200).send({
            success:true,
            message:"Login User created successfully",
            user:{
                name:user.name,
                email:user.email,
                password:user.password,
                phone:user.phone,
                address:user.address,
                answer:user.answer,
                role:user.role
            },
            token
        })
    }
    catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error in login user"
        })
    }
}

const testController = (req,res)=>{
    res.send("test controller")
}

const forgotPasswordController = async (req,res) => {
    try{
        const {email,answer,newPassword} = req.body
        if(!email)
        {
            res.status(404).send({
                message:"Email is required!"
            })
        }
        if(!newPassword)
        {
            res.status(404).send({
                message:"Password is required!"
            })
        }
        if(!answer)
         {
            res.status(404).send({
                message:"Answer is required!"
            })
         }
         const user = await authModel.findOne({email,answer})
         if(!user)
          {
            return res.status(404).send({
                success:false,
                message:"Incorrect email or answer"
            })
          }
          const hashed = await hashPassword(newPassword)
          await authModel.findByIdAndUpdate(user._id,{password:hashed})
          res.status(200).send({
            success:true,
            message:"Password reset successfully"
          })
    }
    catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Something went wrong!"
        })
    }
    
}

const getAllUsersController = async (req,res) => {
    try
    {
        let users = await authModel.find({})
        res.status(200).send({
            success:true,
            message:"Got all users",
            users
        })
    }
    catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Cannot get all users!"
        })
    }
}

module.exports = { createUserController , loginController , testController , forgotPasswordController , getAllUsersController  }
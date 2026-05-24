const express = require('express')
const app = express()
const { createUserController , loginController , testController , forgotPasswordController , getAllUsersController } = require('../controllers/authControllers')
const { requireSignIn , isAdmin } = require('../middlewares/authMiddleware')
const router = express.Router()

router.post('/create-user',createUserController)
router.post('/create-login',loginController)
router.get('/test',requireSignIn,isAdmin,testController)
router.post('/forgotpass',forgotPasswordController)
router.get('/allusers',getAllUsersController)
router.get('/userauth',requireSignIn,(req,res)=>{
    res.status(200).send({ok:true})
})
router.get('/adminauth',requireSignIn,isAdmin,(req,res)=>{
    res.status(200).send({ok:true})
})


module.exports = router
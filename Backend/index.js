const express = require('express')
const app = express()
const connectDB = require('./config/db.js')
const dotenv = require('dotenv')
const cors = require('cors')
const colors = require('colors')
const authRoutes = require('./routes/authRoutes')
const categoryRoutes = require('./routes/categoryRoutes')
const productRoutes = require('./routes/productRoutes');

app.use(express.json())
app.use(cors())
app.use("/auth",authRoutes)
app.use("/category",categoryRoutes)
app.use("/product", productRoutes);

dotenv.config()
connectDB()

let PORT = process.env.PORT

app.listen(PORT,()=>{
  console.log(`Successfully connected to the port ${PORT}`.bgGreen.red)
})
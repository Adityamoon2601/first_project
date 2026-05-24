const mongoose = require('mongoose')
const colors = require('colors')

const connectDB = async (req,res) => {
    try{
        let conn = await mongoose.connect(process.env.MONGO_URL)
        console.log(`Successfully connected to the mongoDB server${conn.connection.host}`.bgBlue.green)
    }
    catch(error)
    {
        console.log(`Error served while connecting to a server`.red)
    }
}

module.exports = connectDB
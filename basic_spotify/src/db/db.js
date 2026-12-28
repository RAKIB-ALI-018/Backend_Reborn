const mongoose = require("mongoose")

async function connectTodb() {
    try {

        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected To Databse.")
        
    } catch (error) {
        console.error("Connection Failed: ", error)
        
    }
    
}

module.exports = connectTodb
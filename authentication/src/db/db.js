const mongoose = require("mongoose")


async function connectTodb(){
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to DB.")
        
    } catch (error) {
        console.error("Database connection error:", error)
        
    }
}

module.exports = connectTodb
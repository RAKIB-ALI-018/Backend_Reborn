const mongoose = require("mongoose")

async function connectTodb(){
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Conneted to DB.")
        
    } catch (error) {
        console.error("Connection failed: ", error)      
    }
}

module.exports = connectTodb
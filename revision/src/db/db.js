//database connection

const mongoose = require("mongoose")

async function connectTodb(){
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected To DB.")
    } catch (err) {
        console.error("DB connection failed:", err.message)
        process.exit(1)
    }
}

module.exports = connectTodb
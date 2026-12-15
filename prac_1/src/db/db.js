const mongoose = require("mongoose")

async function connectTodb(){
    await mongoose.connect("mongodb+srv://rakibali99580_db_user:Padf0OiW2jzZgq8b@cluster0.840zxjm.mongodb.net/practice_db")
    console.log("Connected to db.")
}

module.exports = connectTodb
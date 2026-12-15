const mongoose = require("mongoose")

async function connectTodb(){
    await mongoose.connect("mongodb+srv://rakibali99580_db_user:Padf0OiW2jzZgq8b@cluster0.840zxjm.mongodb.net/db1")
    console.log("Connected To DB.");
    
}

module.exports = connectTodb
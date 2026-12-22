const mongoose = require("mongoose")

async function connectTodb(){
    await mongoose.connect("mongodb+srv://rakibali99580_db_user:Padf0OiW2jzZgq8b@cluster0.840zxjm.mongodb.net/post");

    console.log("Connected to DB.");
    
}

module.exports = connectTodb
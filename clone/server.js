// server.js is responsible for start the server, running the server and connecting to database

require("dotenv").config()

const app = require("./src/app")
const connectTodb = require("./src/db/db")

connectTodb()

app.listen(3000, ()=>{
    console.log("Server is running on port 3000.")
})
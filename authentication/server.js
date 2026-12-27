//responsible for start and running the servers
//as well as connecting with the database
require("dotenv").config()

const app = require("./src/app")

const connectTodb = require("./src/db/db")
connectTodb()


app.listen(3000, ()=>{
    console.log("Server is running on port 3000.")
})
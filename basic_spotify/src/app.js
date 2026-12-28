const express = require("express")
const cookieParser = require("cookie-parser")
const authRoutes = require("./routes/auth.routes")
const musicRoutes = require("./routes/music.routes")




const app = express()
app.use(express.json()) //is there so your server can read JSON data sent in the request body.
app.use(cookieParser()) //lets your server read cookies sent by the client.

app.use('/api/auth', authRoutes)
app.use("/api/music", musicRoutes);


module.exports = app
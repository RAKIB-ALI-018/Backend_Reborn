
const express = require("express")

const authRoutes = require("./routes/auth.routes")
const postRoutes = require("./routes/post.routes")

const cookieParser = require("cookie-parser")


const app = express()
app.use(express.json()) //middleware
app.use(cookieParser())


app.use('/api/auth', authRoutes)
app.use('/api/create', postRoutes)


module.exports = app
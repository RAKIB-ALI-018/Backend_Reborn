//create the server

const express = require("express")
const multer = require("multer")
// Multer reads the uploaded file from the request. A file is sent as multipart/form-data, which express.json() can't parse. Multer parses it and puts the file in req.file, and text fields like caption in req.body.
const uploadFile = require("./services/storage.service")
const cors = require("cors")

const connectTodb = require("./db/db")
const postModel = require("./model/post.model")
connectTodb()

const app = express()
app.use(cors())
app.use(express.json()) 
// --> ye middleware use nhi hoga kyuki data raw format mein nahi aa rha hai blki data format m aayega
// to ab hum multer ka use krenge(npm i multer)

const upload = multer({ storage: multer.memoryStorage() })


//POST
app.post('/create_post', upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "image is required" })
        }

        const result = await uploadFile(req.file)

        const post = await postModel.create({
            image:result.url,
            caption:req.body.caption
        })

        res.status(201).json({ url: result.url, caption: req.body.caption })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "upload failed" })
    }
})

//GET
app.get('/posts', async(req, res)=>{
    const posts = await postModel.find()

    res.status(200).json({
        message:"All Posts Fetched Successfully.",
        posts
    })
})

module.exports = app
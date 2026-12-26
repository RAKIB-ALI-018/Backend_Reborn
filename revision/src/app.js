//create the server

const express = require("express")
const postModel = require("./model/post.model")
const connectTodb = require("./db/db")
const multer = require("multer")
const uploadFile = require("./service/storage.service")

const app = express()
connectTodb()

const upload = multer({ storage: multer.memoryStorage() })
//POST
app.post('/create-post', upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            res.status(400).json({
                message: "Image is required."
            })
        }

        const result = await uploadFile(req.file)

        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        })

        res.status(201).json({
            message: "Post created successfully...",
            url: result.url, caption: req.body.caption
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Upload Failed!"})

    }
})

//GET

module.exports = app
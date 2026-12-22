//create the server

const express = require("express")
const multer = require("multer")
const uploadFile = require("./services/storage.service")

const connectTodb = require("./db/db")
connectTodb()

const app = express()
// app.use(express.json()) --> ye middleware use nhi hoga kyuki data raw format mein nahi aa rha hai blki data format m aayega
// to ab hum multer ka use krenge(npm i multer)

const upload = multer({ storage: multer.memoryStorage() })


//POST
app.post('/create_post', upload.single("image"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "image is required" })
        }

        const result = await uploadFile(req.file)

        res.status(201).json({ url: result.url, caption: req.body.caption })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "upload failed" })
    }
})

module.exports = app
const express = require("express")
const musicController = require("../controllers/music.controller")

const router = express.Router()

//
const multer = require("multer")
const upload = multer({
    storage:multer.memoryStorage()

})
//


//POST /api/music/upload
router.post('/upload', upload.single("music"), musicController.uploadMusic)

//POST /api/music/album
router.post('/album', musicController.createAlbum)

module.exports = router
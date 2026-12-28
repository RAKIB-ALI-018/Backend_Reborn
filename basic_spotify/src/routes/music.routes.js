const express = require("express")
const musicController = require("../controllers/music.controller")
const authMiddleware = require("../middlewares/auth.middleware")

const multer = require("multer")
const upload = multer({
    storage:multer.memoryStorage()

})

const router = express.Router()

router.post('/upload',authMiddleware.authArtist, upload.single("music"), musicController.createMusic)

router.post('/album',authMiddleware.authArtist, musicController.createAlbum)

//API to get all the musics(only user can)
router.get("/", authMiddleware.authUser, musicController.getAllMusics )

//API to get album(only user can)
router.get("/albums", authMiddleware.authUser, musicController.getAlbum)


router.get("/albums/:albumId", authMiddleware.authUser, musicController.getAlbumById)

module.exports = router
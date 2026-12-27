const express = require("express")
const postController = require("../controllers/post.controller")

const router = express.Router()

//POST /api/create/post
router.post('/post',postController.createPost)

module.exports = router
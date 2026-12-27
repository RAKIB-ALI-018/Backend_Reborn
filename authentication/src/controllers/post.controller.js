const express = require("express")

const jwt = require("jsonwebtoken")
const postModel = require("../models/post.model")

async function createPost(req, res) {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({ message: "Please log in" })
    }

    let decoded
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" })
    }

    const post = await postModel.create({
        image: req.body.image,       // was: title: req.body.title
        caption: req.body.caption,
        user: decoded.id
    })

    res.status(201).json({ post })
}

module.exports = { createPost }
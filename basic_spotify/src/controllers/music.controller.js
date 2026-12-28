const jwt = require("jsonwebtoken")
const musicModel = require("../models/music.model")
const albumModel = require("../models/album.model")
const { uploadFile } = require("../services/storage.servive")

//Function to upload music
async function createMusic(req, res) {
    const { title } = req.body || {}

    if (!req.file || !title) {
        return res.status(400).json({
            message: "Title and music file are required."
        })
    }

    try {
        const result = await uploadFile(req.file)

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id
        })

        res.status(201).json({
            message: "Music created successfully...",
            music
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({
            message: "Upload failed"
        })
    }
}

// Function to create ALBUM
async function createAlbum(req, res) {
    const { title, musics } = req.body

    try {
        const album = await albumModel.create({
            title,
            artist: req.user.id,
            musics: musics
        })

        res.status(201).json({
            message: "Album created successfully.",
            title: album.title,
            artist: album.artist,
            musics: album.musics
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({
            message: "Album creation failed"
        })
    }
}

//Function to get all the musics uploaded by artist
async function getAllMusics(req, res){
    const musics = await musicModel.find().limit(1).populate("artist", "username email")

    res.status(200).json({
        message:"All musics fetched successfully.",
        musics:musics
    })
}

//Function to gett all the created album
async function getAlbum(req, res){
    const album = await albumModel.find().select("artist title ").populate("artist", "username email")

    res.status(200).json({
        message:"Album Fetched Successfully.",
        album:album
    })

}

async function getAlbumById(req, res){
    const albumId = req.params.albumId

    const album = await albumModel.findById(albumId).populate("artist", "username email").populate("musics")

    res.status(200).json({
        message:"Album fetched successfully.",
        album:album
    })

}

module.exports = { createMusic, createAlbum, getAllMusics, getAlbum, getAlbumById }
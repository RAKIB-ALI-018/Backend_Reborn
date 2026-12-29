const musicModel = require("../models/music.model")
const jwt = require("jsonwebtoken")
const { uploadFile } = require("../services/storage.service")
const albumModel = require("../models/album.model")

async function uploadMusic(req, res) {
    //authArtist
    const token = req.cookies.token
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized."
        })
    }

    let decoded
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== 'artist') {
            return res.status(403).json({
                message: "You don't have access to upload the music."
            })
        }

    } catch (error) {
        console.log(error)
        return res.status(401).json({
            message: "Unauthorized."
        })

    }
    //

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
            artist: decoded.id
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

async function createAlbum(req, res) {
    //authUser
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized."
        })
    }

    let decoded;
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)
        if (decoded.role !== 'user') {
            return res.status(403).json({
                message: "You do not have access to create the album."
            })
        }

    } catch (error) {
        console.error(error)
        return res.status(401).json({
            message: "Unauthorized."
        })
    }
    //
    const { title, musics } = req.body

    try {
        const album = albumModel.create({
            title,
            artist: decoded.id,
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
        return res.status(500).json({
            message:"Album creation failed."
        })

    }

}

module.exports = { uploadMusic, createAlbum }
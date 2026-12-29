const mongoose = require("mongoose")

const musicSchema = new mongoose.Schema({
    uri: {
        type: String,
        required: true,

    },
    title: {
        type: String,
        required: true
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId, //means the field stores a user's _id, not their name or full details.
        ref: "user",
        required: true
    }
})

const musicModel = mongoose.model("music", musicSchema)

module.exports = musicModel
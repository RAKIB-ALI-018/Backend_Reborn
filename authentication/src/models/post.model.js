const mongoose = require("mongoose")

const postSchema = new mongoose.Schema(
    {
        image: {
            type: String,   // URL of the uploaded image
            required: true
        },
        caption: {
            type: String,
            default: "",
            trim: true
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true
        }
    },
    { timestamps: true }
)

const postModel = mongoose.model("post", postSchema)

module.exports = postModel
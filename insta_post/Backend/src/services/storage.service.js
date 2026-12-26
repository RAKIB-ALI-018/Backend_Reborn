const ImageKit = require("@imagekit/nodejs")
const { toFile } = require("@imagekit/nodejs")

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(file) {
    const result = await imagekit.files.upload({
        file: await toFile(file.buffer, file.originalname),
        fileName: file.originalname
    })
    return result
}

module.exports = uploadFile


// NOTE:why services folder is being used?

// The services folder keeps code that talks to external services or does a specific job separate from the rest of your app. Here, storage.service.js has one job: upload a file to ImageKit and return the result.
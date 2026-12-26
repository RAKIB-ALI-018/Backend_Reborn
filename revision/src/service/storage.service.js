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

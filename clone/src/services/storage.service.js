const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

/**
 * Upload a music file to ImageKit.
 * @param {Express.Multer.File} file - req.file from multer (memory storage)
 * @returns ImageKit response (contains url, fileId, name, ...)
 */

async function uploadFile(file) {
  return client.files.upload({
    file: await toFile(file.buffer, file.originalname),
    fileName: `${Date.now()}-${file.originalname}`,
    folder: "/music",
  });
}

module.exports = { uploadFile };
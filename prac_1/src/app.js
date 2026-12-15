// create the server

const express = require('express')
const connectTodb = require("./db/db")
const noteModel = require("./models/note.model")

const app = express()

module.exports = app
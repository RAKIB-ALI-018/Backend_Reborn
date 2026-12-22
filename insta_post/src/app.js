//create the server

const express = require("express")
const connectTodb = require("./db/db")

const app = express()
connectTodb()

module.exports = app
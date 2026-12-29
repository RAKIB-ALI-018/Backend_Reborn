const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

async function userRegister(req, res) {
    const { username, email, password, role = "user" } = req.body

    const iseUserAlreadyExist = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (iseUserAlreadyExist) {
        return res.status(409).json({
            message: "User Already Exist."
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username, password: hash, email, role
    })

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User Registered Successfully.",
        user,
        token
    })

}

async function userLogin(req, res){
    const {username, email, password} = req.body

    const user = await userModel.findOne({
        $or:[
            {email},
            {username}
        ]
    })

    if(!user){
        return res.status(401).json({
            message:"User not found."
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid){
        return res.status(401).json({
            message:"Password is incorrect"
        })
    }

    const token = jwt.sign({
        id:user._id,
        role:user.role
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message:"User Logged In Successfully."
    })

}

module.exports = {userRegister, userLogin}
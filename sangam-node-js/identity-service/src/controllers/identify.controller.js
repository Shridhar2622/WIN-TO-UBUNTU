
const logger = require("../utils/logger")
const { validateRegistration } = require("../utils/validation")
const User = require("../models/User")
const generateTokens = require("../utils/generateToken")


//user registration

const register = async (req, res) => {
    try {
        const { error } = validateRegistration(req.body)
        if (error) {
            logger.warn('Validation error', error.details[0].message)
            return res.status(400).json({
                success: false,
                message: error.details[0].message
            })
        }
        const { email, username, password } = req.body
        const userByEmail = await User.findOne({ email })
        const userByUsername = await User.findOne({ username })
        if (userByEmail) {
            logger.warn("Email already exist, please log in")
            return res.status(409).json({
                success: false,
                message: "Email already exists, please log in"
            })
        }
        if (userByUsername) {
            logger.warn("Username already exists, please use different username")
            return res.status(409).json({
                success: false,
                message: "Username already exists, please use different username"
            })
        }

        const user = await User.create({
            email,
            username,
            password
        })
        logger.info("User saved successfully", user._id)
        const { accessToken, refreshToken } = await generateTokens(user)
        return res.status(201).json({
            success: true,
            message: "Your account has been created successfully",
            accessToken,
            refreshToken
        })

    } catch (e) {
        logger.error('Registration error occurred', e)
        res.status(500).json({
            success: false,
            message: "Server error, Please try again later"
        })

    }

}

//user login













//refresh token











//logout






module.exports = { register }
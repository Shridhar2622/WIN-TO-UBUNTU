const User = require("../models/User")


async function searchUser(req, res) {
    try {
        const { email } = req.query

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({
                message: "user not found"
            })
        }


        return res.status(200).json({
            name: user.name,
            id: user._id,
            email: user.email
        })
    } catch (e) {
        return res.status(500).json({
            message: "Server error, Please try again later"
        })
    }

}

async function isUser(req, res) {

    try {
        return res.status(200).json(req.currentUser);

    } catch (error) {
        return res.status(500).json({
            message: "Server error, Please try again later"
        })
    }

}

async function allUser(req, res) {
    try {
        const currentUser = req.currentUser._id
        if (!currentUser) {
            return res.status(400).json({
                message: "You are not authorized, Please login to continue"
            })
        }
        const users = await User.find({
            _id: { $ne: currentUser }
        }).select("-password").limit(20);

        return res.status(200).json(users);

    } catch (e) {
        return res.status(500).json({
            message: "Server error, Please try again later"
        })
    }

}


async function getChatUsers(req,res)
{
    try {

        
    } catch (error) {
        return res.status.json({
            "Error": error
        })
    }

}

module.exports = { searchUser, isUser, allUser }
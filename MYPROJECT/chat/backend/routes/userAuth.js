const express = require("express")
const route = express.Router()
const userAuthMiddleware =require("../middlewares/userAuthMiddleware")
const verifyUserMiddleware =require("../middlewares/verifyUserMiddleware")
const {profile, login, signUp, logout } = require("../controllers/userAuth")



//routes
route.post("/signup", signUp)
route.post("/login", login)
route.post("/logout", logout)
route.post("/profile",userAuthMiddleware,verifyUserMiddleware,profile)


module.exports = route
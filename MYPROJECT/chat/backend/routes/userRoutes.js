const express=require("express")
const route=express.Router()
const userAuthMiddleware =require("../middlewares/userAuthMiddleware")
const verifyUserMiddleware =require("../middlewares/verifyUserMiddleware")

const {allUser,searchUser,isUser} =require("../controllers/userChat")



route.get("/chat",userAuthMiddleware,verifyUserMiddleware,isUser)
route.get("/searchUser",userAuthMiddleware,verifyUserMiddleware,searchUser)

route.get("/allUser",userAuthMiddleware,verifyUserMiddleware,allUser)









module.exports=route
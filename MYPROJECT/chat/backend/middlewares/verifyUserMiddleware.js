const User = require("../models/User")
async function verifyUser(req,res,next)
{
    try{
    const email=req.user.email
    const user= await User.findOne({email})
    if(!user)
    {
        return res.status(401).json({
            message: "You are not authorized, please login to continue"
        })
    }
    req.currentUser=user
    next()
}
catch(e)
{
    return res.status(401).json({ message: "Unauthorized" });
}
}



module.exports=verifyUser
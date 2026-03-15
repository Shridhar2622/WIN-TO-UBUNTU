const express = require("express")
const app = express()
const map = new Map()
const time = 60 * 1000;
const limit = 3;
function ratelimiter(req,res,next){
    const ip = req.ip
    const record = map.get(ip)
    if (!record) {
        map.set(ip, {
            count: 1,
            expires: Date.now() + time
        })
        return next()
    }
    if (Date.now() > record.expires) {
        map.set(ip, {
            count: 1,
            expires: Date.now() + time
        })
        return next()
    }
    if (record.count >= limit) {
        return res.status(401).json({
            message: "To many request please try again later"
        })
    }
    record.count++;
    map.set(ip, record)
    next();
}

app.get("/limit", ratelimiter, (req, res) => {
    res.send("Hie welcome to our website")
})

app.listen(3000)
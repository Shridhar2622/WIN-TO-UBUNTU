const express = require("express")
const helmet = require("helmet")
const identifyRoute = require("./routes/identity.route")
const {rateLimit} =require("express-rate-limit")
const Redis = require("ioredis")
const { RateLimiterRedis } = require("rate-limiter-flexible")
const cors = require("cors")
const errorHandler=require("./middlewares/errorHandler")
const {RedisStore} =require("rate-limit-redis")
const logger = require("./utils/logger")
const mongoose = require("mongoose")


require("dotenv").config();
const app = express()

mongoose.connect(process.env.MONGO_URL)
    .then(() => { logger.info("MongoDB connected") })
    .catch((e) => { logger.info(e) })


const redisClient = new Redis(process.env.REDIS_URL)

//middleware
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use((req, res, next) => {
    logger.info(`recieved ${req.method} request to ${req.url}`)
    logger.info(`Request body ${req.body}`)
    next()
})


const rateLimiter = new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: 'middleware',
    points: 10,
    duration: 1
})
app.use((req, res, next) => {
    rateLimiter.consume(req.ip).then(() => next()).catch(() => {
        logger.warn(`Rate limit exceed for ip: ${req.ip}`)
        res.status(429).json({ success: false, message: 'To many requests' })
    })
})

//ip based rate limiting
const sensitiveEndpoints=rateLimit({
    windowMs: 15*60*1000,
    max: 50,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req,res)=>{
        logger.warn(`Sensitive endpoints rate limit exceed for IP: ${req.ip}`)
        res.status(429).json({ success: false, message: 'To many requests' })
    },
    store: new RedisStore({
        sendCommand: (...args)=> redisClient.call(...args)
    })
})

app.use("/api/v1/auth/register", sensitiveEndpoints)

//routes
app.use("/api/v1/auth", sensitiveEndpoints,identifyRoute)


//error handeler
app.use(errorHandler)


app.listen(process.env.PORT, () => {
    logger.info("Server is running on" + process.env.PORT)
})

//unhandle promise rejection
process.on('unhandledRejection',(reason,promise)=>{
    logger.error(`unhandledrejection at ${promise} reason ${reason}`)
})
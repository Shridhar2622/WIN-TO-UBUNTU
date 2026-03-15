const mongoose = require("mongoose")

async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database connected successfully")
    } catch (e) {
        console.error("Database connection failed:", e.message)
        process.exit(1)
    }
}

module.exports = connectDB
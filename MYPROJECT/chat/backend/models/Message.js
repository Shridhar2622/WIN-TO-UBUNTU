const mongoose = require("mongoose")


const MessageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    text: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["sent", "delivered", "read"],
        default: "sent"
    },
    deliveredAt: { type: Date },
    readAt: { type: Date }
}, { timestamps: true })

module.exports = mongoose.model("Message", MessageSchema)
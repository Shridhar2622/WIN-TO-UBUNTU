const mongoose = require('mongoose');

const ShopkeeperSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    shopName: { type: String, required: true },
    phone: String,
    address: String,
    isOnline: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Shopkeeper', ShopkeeperSchema);

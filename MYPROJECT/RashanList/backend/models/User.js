const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    phone: { type: String, unique: true, sparse: true }, // Sparse allows null/unique
    name: String,
    savedAddresses: [String],
    deviceToken: String, // For push notifications later
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);

const mongoose = require('mongoose');

const GroceryListSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null // Nullable for guest users
    },
    shopkeeperId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Shopkeeper',
        default: null // Null for draft, set when sent
    },
    guestId: { type: String }, // For tracking guests via browser/localstorage ID
    status: {
        type: String,
        enum: ['DRAFT', 'SENT', 'REVIEWED', 'COMPLETED'],
        default: 'DRAFT'
    },
    items: [
        {
            productId: String,
            name: String,
            requestedBrand: String,
            requestedQty: String, // e.g., "5kg"
            tags: String, // Category or tags from frontend

            // Shopkeeper Updates
            isAvailable: { type: Boolean, default: true },
            finalPrice: { type: Number, default: 0 },
            notes: String
        }
    ],
    totalEstimated: { type: Number, default: 0 },
    totalFinal: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('GroceryList', GroceryListSchema);

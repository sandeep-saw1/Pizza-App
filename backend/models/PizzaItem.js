const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    prices: {
        small: { type: Number, required: true },
        medium: { type: Number, required: true },
        large: { type: Number, required: true }
    },
    category: {
        type: String,
        enum: ['veg', 'non-veg'],
        required: true
    },
    image: {
        type: String,
        required: true
    },
    ingredients: [String],
    isAvailable: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Pizza', pizzaSchema);
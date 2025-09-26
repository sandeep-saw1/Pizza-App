const express = require('express');
const Pizza = require('../models/PizzaItem');
const router = express.Router();

// Get all pizzas
router.get('/', async (req, res) => {
    try {
        const pizzas = await Pizza.find({ isAvailable: true });
        res.json(pizzas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get pizza by ID
router.get('/:id', async (req, res) => {
    try {
        const pizza = await Pizza.findById(req.params.id);
        if (!pizza) {
            return res.status(404).json({ message: 'Pizza not found' });
        }
        res.json(pizza);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add new pizza (Admin only)
router.post('/', async (req, res) => {
    try {
        const pizza = await Pizza.create(req.body);
        res.status(201).json(pizza);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
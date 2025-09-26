const express = require('express');
const Order = require('../models/Order');
const Pizza = require('../models/PizzaItem');
const auth = require('../middleware/auth');
const router = express.Router();

// Create new order
router.post('/', auth, async (req, res) => {
    try {
        const { items, deliveryAddress, paymentMethod } = req.body;

        // Calculate total amount
        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {
            const pizza = await Pizza.findById(item.pizzaId);
            if (!pizza) {
                return res.status(404).json({ message: `Pizza ${item.pizzaId} not found` });
            }

            const price = pizza.prices[item.size];
            totalAmount += price * item.quantity;

            orderItems.push({
                pizza: item.pizzaId,
                size: item.size,
                quantity: item.quantity,
                price: price
            });
        }

        const order = await Order.create({
            user: req.user.id,
            items: orderItems,
            totalAmount,
            deliveryAddress,
            paymentMethod
        });

        const populatedOrder = await Order.findById(order._id)
            .populate('user', 'name email')
            .populate('items.pizza');

        res.status(201).json(populatedOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get user orders
router.get('/my-orders', auth, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id })
            .populate('items.pizza')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get order by ID
router.get('/:id', auth, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate('items.pizza');
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Check if user owns the order or is admin
        if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
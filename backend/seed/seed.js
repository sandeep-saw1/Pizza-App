const mongoose = require('mongoose');
const Pizza = require('../models/PizzaItem');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const samplePizzas = [
    {
        name: "Margherita",
        description: "Classic delight with 100% real mozzarella cheese",
        prices: { small: 199, medium: 399, large: 599 },
        category: "veg",
        image: "/images/margherita.jpg",
        ingredients: ["Tomato", "Mozzarella", "Basil"]
    },
    {
        name: "Pepperoni",
        description: "Spicy pepperoni with extra cheese",
        prices: { small: 299, medium: 499, large: 699 },
        category: "non-veg",
        image: "/images/pepperoni.jpg",
        ingredients: ["Pepperoni", "Mozzarella", "Tomato Sauce"]
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        await Pizza.deleteMany();
        await User.deleteMany();

        // Create admin user
        const adminUser = await User.create({
            name: "Admin",
            email: "admin@pizza.com",
            password: "admin123",
            role: "admin"
        });

        // Add sample pizzas
        await Pizza.insertMany(samplePizzas);

        console.log('Database seeded successfully');
        process.exit();
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seedDatabase();
const asyncHandler = require('express-async-handler');
const Customer = require('../models/customerModel');

// @desc    Get all customers
// @route   GET /api/customers
// @access  Private
const getCustomers = asyncHandler(async (req, res) => {
    let customers = await Customer.find({ user: req.user._id }).sort({ lastVisit: -1 });

    // Seed mock data if empty
    if (customers.length === 0) {
        const mockCustomers = [
            { name: 'Arjun Mehta', email: 'arjun@example.com', visits: 12, spent: 4500, lastVisit: new Date(Date.now() - 2 * 86400000) },
            { name: 'Priya Sharma', email: 'priya@example.com', visits: 8, spent: 2800, lastVisit: new Date(Date.now() - 5 * 86400000) },
            { name: 'Rahul Verma', email: 'rahul@example.com', visits: 24, spent: 12000, lastVisit: new Date(Date.now() - 1 * 86400000) },
            { name: 'Sneha Gupta', email: 'sneha@example.com', visits: 3, spent: 1200, lastVisit: new Date(Date.now() - 7 * 86400000) },
            { name: 'Vikram Singh', email: 'vikram@example.com', visits: 15, spent: 6700, lastVisit: new Date(Date.now() - 3 * 86400000) }
        ];

        // Add user ID to mock data
        const seededCustomers = mockCustomers.map(c => ({ ...c, user: req.user._id }));
        customers = await Customer.insertMany(seededCustomers);
    }

    res.json(customers);
});

// @desc    Create a customer
// @route   POST /api/customers
// @access  Private
const createCustomer = asyncHandler(async (req, res) => {
    const { name, email, phone } = req.body;

    if (!name || !email) {
        res.status(400);
        throw new Error('Please provide name and email');
    }

    const customerExists = await Customer.findOne({ user: req.user._id, email });
    if (customerExists) {
        res.status(400);
        throw new Error('Customer already exists');
    }

    const customer = await Customer.create({
        user: req.user._id,
        name,
        email,
        phone,
        visits: 0,
        spent: 0,
        lastVisit: Date.now()
    });

    res.status(201).json(customer);
});

module.exports = { getCustomers, createCustomer };

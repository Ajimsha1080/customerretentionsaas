const asyncHandler = require('express-async-handler');
const Automation = require('../models/automationModel');

// @desc    Get all automations
// @route   GET /api/automations
// @access  Private
const getAutomations = asyncHandler(async (req, res) => {
    let automations = await Automation.find({ user: req.user._id });

    // Seed mock data if empty
    if (automations.length === 0) {
        const mockAutomations = [
            { title: 'Birthday Special', desc: 'Send a 20% off coupon 3 days before customer birthday.', type: 'Birthday', status: 'Active' },
            { title: 'Win-Back Campaign', desc: 'Automatically engage customers who haven\'t visited in 30 days.', type: 'WinBack', status: 'Active' },
            { title: 'New Customer Welcome', desc: 'Send a welcome message and 10% off on second visit.', type: 'Welcome', status: 'Paused' },
            { title: 'Loyalty Tier Upgrade', desc: 'Notify customers when they reach Gold tier.', type: 'Loyalty', status: 'Draft' }
        ];

        const seededAutomations = mockAutomations.map(a => ({ ...a, user: req.user._id }));
        automations = await Automation.insertMany(seededAutomations);
    }

    res.json(automations);
});

module.exports = { getAutomations };

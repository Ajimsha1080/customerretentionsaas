const asyncHandler = require('express-async-handler');

const getDashboardStats = asyncHandler(async (req, res) => {
    // In a real app, this would aggregate data from DB
    res.json([
        { label: 'Total Revenue', value: '₹12,450', change: '+15%', icon: 'TrendingUp' },
        { label: 'Active Customers', value: '1,240', change: '+8%', icon: 'Users' },
        { label: 'Campaigns Sent', value: '45', change: '+12%', icon: 'MessageCircle' },
        { label: 'Click Rate', value: '24%', change: '+5%', icon: 'MousePointer' },
    ]);
});

module.exports = { getDashboardStats };

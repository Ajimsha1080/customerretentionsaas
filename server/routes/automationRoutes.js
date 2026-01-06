const express = require('express');
const router = express.Router();
const { getAutomations } = require('../controllers/automationController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getAutomations);

module.exports = router;

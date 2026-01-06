const express = require('express');
const router = express.Router();
const { trackOpen, trackClick } = require('../controllers/trackingController');

router.get('/open/:campaignId', trackOpen);
router.get('/click/:campaignId', trackClick);

module.exports = router;

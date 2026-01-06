const asyncHandler = require('express-async-handler');
const Campaign = require('../models/campaignModel');
const Event = require('../models/eventModel');

// @desc    Track email/SMS open
// @route   GET /api/track/open/:campaignId
// @access  Public
const trackOpen = asyncHandler(async (req, res) => {
    const { campaignId } = req.params;

    const campaign = await Campaign.findById(campaignId);
    if (campaign) {
        // Idempotency check could go here using IP/UserAgent + CampaignID in 24h window
        await Campaign.findByIdAndUpdate(campaignId, { $inc: { openedCount: 1 } });

        await Event.create({
            campaign: campaignId,
            type: 'OPENED',
            meta: {
                ip: req.ip,
                userAgent: req.get('User-Agent')
            }
        });
    }

    // Return a 1x1 transparent pixel
    const pixel = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');
    res.writeHead(200, {
        'Content-Type': 'image/gif',
        'Content-Length': pixel.length
    });
    res.end(pixel);
});

// @desc    Track link click
// @route   GET /api/track/click/:campaignId
// @access  Public
const trackClick = asyncHandler(async (req, res) => {
    const { campaignId } = req.params;
    const { url } = req.query; // Destination URL

    if (campaignId) {
        await Campaign.findByIdAndUpdate(campaignId, { $inc: { clickedCount: 1 } });

        await Event.create({
            campaign: campaignId,
            type: 'CLICKED',
            meta: {
                destination: url,
                ip: req.ip,
                userAgent: req.get('User-Agent')
            }
        });
    }

    // Redirect to actual destination or fallback
    res.redirect(url || 'http://localhost:5173');
});

module.exports = { trackOpen, trackClick };

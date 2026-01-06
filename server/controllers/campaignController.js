const asyncHandler = require('express-async-handler');
const Campaign = require('../models/campaignModel');

// @desc    Get all campaigns
// @route   GET /api/campaigns
// @access  Private
const getCampaigns = asyncHandler(async (req, res) => {
    const campaigns = await Campaign.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(campaigns);
});

// @desc    Create a campaign
// @route   POST /api/campaigns
// @access  Private
const createCampaign = asyncHandler(async (req, res) => {
    const { name, type, content } = req.body;

    if (!name || !type || !content) {
        res.status(400);
        throw new Error('Please fill in all fields');
    }

    const campaign = await Campaign.create({
        user: req.user._id,
        name,
        type,
        content,
        status: 'Draft',
        sent: 0,
        openedCount: 0,
        clickedCount: 0
    });

    res.status(201).json(campaign);
});

// @desc    Update a campaign
// @route   PUT /api/campaigns/:id
// @access  Private
const updateCampaign = asyncHandler(async (req, res) => {
    const { name, content, status } = req.body;
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
        res.status(404);
        throw new Error('Campaign not found');
    }

    if (campaign.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    // ENFORCEMENT: Active campaigns cannot be edited
    if (campaign.status === 'Active') {
        res.status(400);
        throw new Error('Cannot edit an Active campaign. Pause it first.');
    }

    // ENFORCEMENT: Completed campaigns are read-only
    if (campaign.status === 'Completed') {
        res.status(400);
        throw new Error('Cannot edit a Completed campaign.');
    }

    campaign.name = name || campaign.name;
    campaign.content = content || campaign.content;
    campaign.status = status || campaign.status;

    const updatedCampaign = await campaign.save();
    res.json(updatedCampaign);
});

// @desc    Delete a campaign
// @route   DELETE /api/campaigns/:id
// @access  Private
const deleteCampaign = asyncHandler(async (req, res) => {
    const campaign = await Campaign.findById(req.params.id);

    if (!campaign) {
        res.status(404);
        throw new Error('Campaign not found');
    }

    if (campaign.user.toString() !== req.user.id) {
        res.status(401);
        throw new Error('User not authorized');
    }

    await campaign.remove();
    res.json({ id: req.params.id });
});

module.exports = { getCampaigns, createCampaign, deleteCampaign, updateCampaign };

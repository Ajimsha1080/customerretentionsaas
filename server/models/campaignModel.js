const mongoose = require('mongoose');

const campaignSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    name: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Active', 'Paused', 'Draft', 'Completed'],
        default: 'Draft'
    },
    type: {
        type: String, // 'SMS', 'WhatsApp', 'Email'
        required: true
    },
    content: {
        type: String,
        required: true
    },
    sent: {
        type: Number,
        default: 0
    },
    openedCount: {
        type: Number,
        default: 0
    },
    clickedCount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

campaignSchema.virtual('openRate').get(function () {
    if (this.sent === 0) return '0%';
    return Math.round((this.openedCount / this.sent) * 100) + '%';
});

campaignSchema.virtual('clickRate').get(function () {
    if (this.sent === 0) return '0%';
    return Math.round((this.clickedCount / this.sent) * 100) + '%';
});

module.exports = mongoose.model('Campaign', campaignSchema);

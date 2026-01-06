const mongoose = require('mongoose');

const automationSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    title: {
        type: String,
        required: true
    },
    desc: {
        type: String,
        required: true
    },
    type: {
        type: String, // 'Birthday', 'WinBack', 'Welcome', 'Loyalty'
        required: true
    },
    status: {
        type: String,
        enum: ['Active', 'Paused', 'Draft'],
        default: 'Active'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Automation', automationSchema);

const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
    campaign: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Campaign'
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer'
    },
    type: {
        type: String,
        enum: ['SENT', 'OPENED', 'CLICKED'],
        required: true
    },
    meta: {
        type: Object, // User agent, IP, etc.
        default: {}
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);

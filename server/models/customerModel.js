const mongoose = require('mongoose');

const customerSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    visits: {
        type: Number,
        default: 1
    },
    spent: {
        type: Number,
        default: 0
    },
    lastVisit: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Customer', customerSchema);

const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    date: {
        type: Date,
        required: true
    },
    venue: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    posterUrl: {
        type: String,
        required: true
    },
    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Committee',
        required: true
    },
    status: {
        type: String,
        enum: ['upcoming', 'completed'],
        default: 'upcoming'
    },
    academicYear: {
        type: String,
        required: true,
        default: '2025-2026'
    },
    isFeatured: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

// Index for performance
eventSchema.index({ date: -1 });
eventSchema.index({ status: 1 });

module.exports = mongoose.model('Event', eventSchema);

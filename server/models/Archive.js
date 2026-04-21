const mongoose = require('mongoose');

const archiveSchema = new mongoose.Schema({
    academicYear: {
        type: String,
        required: true,
        unique: true
    },
    archivedAt: {
        type: Date,
        default: Date.now
    },
    committees: [{
        name: String,
        committeeType: String,
        slug: String,
        motto: String,
        description: String,
        members: [{
            name: String,
            role: String,
            photoUrl: String,
            tier: Number
        }]
    }],
    events: [{
        title: String,
        date: Date,
        venue: String,
        description: String,
        posterUrl: String,
        organizerName: String,
        organizerType: String
    }]
}, { timestamps: true });

module.exports = mongoose.model('Archive', archiveSchema);

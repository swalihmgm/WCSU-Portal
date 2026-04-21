const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
    currentAcademicYear: {
        type: String,
        default: '2025-2026'
    },
    siteName: {
        type: String,
        default: 'WCSU'
    },
    isMaintenanceMode: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);

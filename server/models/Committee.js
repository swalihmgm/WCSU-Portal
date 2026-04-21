const mongoose = require('mongoose');

const committeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    type: {
        type: String,
        enum: ['department', 'subcommittee', 'main_union'],
        required: true
    },
    description: {
        type: String,
        required: true
    },
    motto: {
        type: String,
        trim: true
    },
    socialLinks: {
        instagram: String,
        website: String,
        youtube: String,
        whatsapp: String
    },
    members: [{
        name: String,
        role: String,
        photoUrl: String,
        tier: {
            type: Number,
            enum: [1, 2, 3], // 1: Chairman/Top, 2: Secretary, 3: Members
            default: 3
        }
    }],
    heroImage: {
        type: String,
        default: 'https://res.cloudinary.com/dwmnujf2u/image/upload/f_auto,q_auto/v1767962975/20251123_173008_uozhw2.jpg'
    },
    customLinks: {
        journal: {
            title: String,
            subtitle: String,
            description: String,
            url: String,
            logo: String,
            cta: String
        },
        social: {
            title: String,
            subtitle: String,
            description: String,
            url: String,
            cta: String
        }
    }
}, { timestamps: true });

module.exports = mongoose.model('Committee', committeeSchema);

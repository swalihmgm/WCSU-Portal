const cloudinary = require('../config/cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'wcsu_platform',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
        transformation: [
            {
                width: 1000, // Reduced from 1200 for better compression
                crop: 'limit',
                quality: 'auto:eco', // More aggressive compression
                fetch_format: 'auto'
            }
        ]
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB max original file size to prevent abuse
    }
});

module.exports = { upload };

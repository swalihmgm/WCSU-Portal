const express = require('express');
const router = express.Router();
const { createEvent, getEvents, deleteEvent } = require('../controllers/eventController');
const { verifyToken } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

// Public routes
router.get('/', getEvents);

// Protected routes
router.use(verifyToken);
router.post('/', upload.single('poster'), createEvent);
router.delete('/:id', deleteEvent);

module.exports = router;

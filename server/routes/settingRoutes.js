const express = require('express');
const router = express.Router();
const {
    getSettings,
    updateSettings,
    getArchives,
    getArchiveByYear,
    startNewYear
} = require('../controllers/settingController');
const { verifyToken } = require('../middleware/auth');

// Public routes
router.get('/', getSettings);
router.get('/archives', getArchives);
router.get('/archives/:year', getArchiveByYear);

// Protected routes
router.use(verifyToken);
router.put('/', updateSettings);
router.post('/start-new-year', startNewYear);

module.exports = router;

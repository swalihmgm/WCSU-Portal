const express = require('express');
const router = express.Router();
const {
    updateCommitteeProfile,
    getCommittees,
    getCommitteeById,
    addMember,
    removeMember
} = require('../controllers/committeeController');
const { verifyToken } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

// Public routes
router.get('/', getCommittees);
router.get('/:id', getCommitteeById);

// Protected routes
router.use(verifyToken);
router.put('/:id', updateCommitteeProfile);
router.post('/:id/members', upload.single('photo'), addMember);
router.delete('/:id/members/:memberId', removeMember);

module.exports = router;

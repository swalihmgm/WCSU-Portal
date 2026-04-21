const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Middleware to verify JWT Token
 */
exports.verifyToken = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ message: 'Not authorized, no token provided' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');

        if (!req.user) {
            return res.status(401).json({ message: 'User no longer exists' });
        }

        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token is invalid or expired' });
    }
};

/**
 * Middleware to check permissions based on roles and assigned committees
 * @param {boolean} restrictToAssigned - If true, committee_admins can only access their assigned committee
 */
exports.checkPermission = (restrictToAssigned = true) => {
    return (req, res, next) => {
        // Super Admin has full power
        if (req.user.role === 'super_admin') {
            return next();
        }

        // Committee Admin logic
        if (req.user.role === 'committee_admin') {
            if (!restrictToAssigned) return next();

            // The ID of the committee being accessed should be in req.params.committeeId or req.body.committeeId
            const requestedCommitteeId = req.params.committeeId || req.body.organizer || req.params.id;

            if (req.user.assignedCommittee.toString() === requestedCommitteeId) {
                return next();
            }

            return res.status(403).json({
                message: 'Access denied: You do not have permission to manage this committee'
            });
        }

        return res.status(403).json({ message: 'Access denied: Unauthorized role' });
    };
};

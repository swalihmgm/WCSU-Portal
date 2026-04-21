const User = require('../models/User');

/**
 * @desc    Get all users (Super Admin only)
 * @route   GET /api/users
 * @access  Private (Super Admin)
 */
exports.getUsers = async (req, res) => {
    try {
        if (req.user.role !== 'super_admin') {
            return res.status(403).json({ message: 'Unauthorized: Super Admin access required' });
        }

        const users = await User.find().populate('assignedCommittee', 'name');
        res.status(200).json({
            success: true,
            data: users
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Create a new user (Super Admin only)
 * @route   POST /api/users
 * @access  Private (Super Admin)
 */
exports.createUser = async (req, res) => {
    try {
        if (req.user.role !== 'super_admin') {
            return res.status(403).json({ message: 'Unauthorized: Super Admin access required' });
        }

        const { username, password, assignedCommittee } = req.body;

        // Check if user already exists
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({
            username,
            password,
            role: 'committee_admin', // Fixed role for security
            assignedCommittee
        });

        res.status(201).json({
            success: true,
            data: {
                id: user._id,
                username: user.username,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Delete user
 * @route   DELETE /api/users/:id
 * @access  Private (Super Admin)
 */
exports.deleteUser = async (req, res) => {
    try {
        if (req.user.role !== 'super_admin') {
            return res.status(403).json({ message: 'Unauthorized: Super Admin access required' });
        }

        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

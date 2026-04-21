const Committee = require('../models/Committee');

/**
 * @desc    Update committee profile
 * @route   PUT /api/committees/:id
 * @access  Private (Super Admin or Owner Committee Admin)
 */
exports.updateCommitteeProfile = async (req, res) => {
    try {
        const { description, motto, heroImage, socialLinks, members } = req.body;
        const committeeId = req.params.id;

        // Permission Check
        if (req.user.role === 'committee_admin' && req.user.assignedCommittee.toString() !== committeeId) {
            return res.status(403).json({ message: 'Unauthorized: You can only edit your own committee profile' });
        }

        const committee = await Committee.findById(committeeId);

        if (!committee) {
            return res.status(404).json({ message: 'Committee not found' });
        }

        // Update fields
        if (description !== undefined) committee.description = description;
        if (motto !== undefined) committee.motto = motto;
        if (heroImage !== undefined) committee.heroImage = heroImage;
        if (socialLinks) committee.socialLinks = { ...committee.socialLinks, ...socialLinks };
        if (members) committee.members = members;

        await committee.save();

        res.status(200).json({
            success: true,
            data: committee
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Get all committees
 * @route   GET /api/committees
 * @access  Public
 */
exports.getCommittees = async (req, res) => {
    try {
        const committees = await Committee.find().select('name _id');
        res.status(200).json({
            success: true,
            count: committees.length,
            data: committees
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Get single committee by ID or Slug
 * @route   GET /api/committees/:id
 * @access  Public
 */
exports.getCommitteeById = async (req, res) => {
    try {
        const { id } = req.params;
        let committee;

        // Check if ID is a valid MongoDB ObjectId
        if (id.match(/^[0-9a-fA-F]{24}$/)) {
            committee = await Committee.findById(id);
        } else {
            // Otherwise treat it as a slug
            committee = await Committee.findOne({ slug: id });
        }

        if (!committee) {
            return res.status(404).json({ message: 'Committee not found' });
        }

        res.status(200).json({
            success: true,
            data: committee
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Add member to committee
 * @route   POST /api/committees/:id/members
 * @access  Private
 */
exports.addMember = async (req, res) => {
    try {
        const { name, role, tier } = req.body;
        const committeeId = req.params.id;

        // Permission Check
        if (req.user.role === 'committee_admin' && req.user.assignedCommittee.toString() !== committeeId) {
            return res.status(403).json({ message: 'Unauthorized: You can only edit your own committee members' });
        }

        const committee = await Committee.findById(committeeId);
        if (!committee) return res.status(404).json({ message: 'Committee not found' });

        if (!req.file) {
            return res.status(400).json({ message: 'Member photo is required' });
        }

        const newMember = {
            name,
            role,
            tier: parseInt(tier) || 3,
            photoUrl: req.file.path
        };

        committee.members.push(newMember);
        await committee.save();

        res.status(201).json({
            success: true,
            data: committee
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Remove member from committee
 * @route   DELETE /api/committees/:id/members/:memberId
 * @access  Private
 */
exports.removeMember = async (req, res) => {
    try {
        const { id, memberId } = req.params;

        // Permission Check
        if (req.user.role === 'committee_admin' && req.user.assignedCommittee.toString() !== id) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        const committee = await Committee.findByIdAndUpdate(
            id,
            { $pull: { members: { _id: memberId } } },
            { new: true }
        );

        if (!committee) return res.status(404).json({ message: 'Committee not found' });

        res.status(200).json({
            success: true,
            data: committee
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

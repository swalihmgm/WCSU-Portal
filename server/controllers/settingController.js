const Settings = require('../models/Settings');
const Archive = require('../models/Archive');
const Committee = require('../models/Committee');
const Event = require('../models/Event');

/**
 * @desc    Get site settings
 * @route   GET /api/settings
 */
exports.getSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = await Settings.create({});
        }
        res.status(200).json({ success: true, data: settings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Update site settings
 * @route   PUT /api/settings
 */
exports.updateSettings = async (req, res) => {
    try {
        if (req.user.role !== 'super_admin') {
            return res.status(403).json({ message: 'Unauthorized' });
        }
        const settings = await Settings.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.status(200).json({ success: true, data: settings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Get archive records
 * @route   GET /api/settings/archives
 */
exports.getArchives = async (req, res) => {
    try {
        const archives = await Archive.find().sort({ archivedAt: -1 }).select('academicYear archivedAt');
        res.status(200).json({ success: true, data: archives });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Get single archive detail
 * @route   GET /api/settings/archives/:year
 */
exports.getArchiveByYear = async (req, res) => {
    try {
        const archive = await Archive.findOne({ academicYear: req.params.year });
        if (!archive) return res.status(404).json({ message: 'Archive not found' });
        res.status(200).json({ success: true, data: archive });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Archive current year and start new one
 * @route   POST /api/settings/start-new-year
 * @access  Private (Super Admin)
 */
exports.startNewYear = async (req, res) => {
    try {
        if (req.user.role !== 'super_admin') {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        const { nextYear, confirmCode } = req.body;

        // Safety check
        if (confirmCode !== 'ARCHIVE_DATA_CONFIRM') {
            return res.status(400).json({ message: 'Invalid confirmation code' });
        }

        const settings = await Settings.findOne();
        const currentYear = settings ? settings.currentAcademicYear : 'Unknown';

        // 1. Fetch current state
        const committees = await Committee.find();
        const events = await Event.find().populate('organizer');

        // 2. Prepare Archive
        const archivedCommittees = committees.map(c => ({
            name: c.name,
            committeeType: c.type,
            slug: c.slug,
            motto: c.motto,
            description: c.description,
            members: c.members
        }));

        const archivedEvents = events.map(e => ({
            title: e.title,
            date: e.date,
            venue: e.venue,
            description: e.description,
            posterUrl: e.posterUrl,
            organizerName: e.organizer?.name || 'Unknown',
            organizerType: e.organizer?.type || 'Unknown'
        }));

        // 3. Save to Archive
        await Archive.create({
            academicYear: currentYear,
            committees: archivedCommittees,
            events: archivedEvents
        });

        // 4. CLEAN UP FOR NEW YEAR
        // Clear all committee members
        await Committee.updateMany({}, { $set: { members: [] } });

        // Remove all current events (they are now in archive)
        await Event.deleteMany({});

        // 5. Update Year in Settings
        const updatedSettings = await Settings.findOneAndUpdate(
            {},
            { currentAcademicYear: nextYear },
            { new: true, upsert: true }
        );

        res.status(200).json({
            success: true,
            message: `Year ${currentYear} archived. Welcome to ${nextYear}!`,
            data: updatedSettings
        });

    } catch (error) {
        console.error("Archive error:", error);
        res.status(500).json({ message: error.message });
    }
};

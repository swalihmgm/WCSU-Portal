const Event = require('../models/Event');
const Committee = require('../models/Committee');
const cloudinary = require('../config/cloudinary');

/**
 * @desc    Create a new event
 * @route   POST /api/events
 * @access  Private (Super Admin or Committee Admin for their own committee)
 */
exports.createEvent = async (req, res) => {
    try {
        const { title, date, venue, description, organizer, isFeatured } = req.body;

        // Security Check: Only Super Admin can create for anyone. 
        // Committee Admin must match their assignedCommittee.
        if (req.user.role === 'committee_admin' && req.user.assignedCommittee.toString() !== organizer) {
            return res.status(403).json({ message: 'You can only create events for your assigned committee' });
        }

        let posterUrl = '';
        if (req.file) {
            posterUrl = req.file.path; // Cloudinary URL provided by multer-storage-cloudinary
        } else {
            return res.status(400).json({ message: 'Event poster is required' });
        }

        const newEvent = await Event.create({
            title,
            date,
            venue,
            description,
            organizer,
            posterUrl,
            isFeatured: isFeatured || false,
            academicYear: '2025-2026', // Hardcoded as per requirement
            status: 'upcoming'
        });

        res.status(201).json({
            success: true,
            data: newEvent
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Get all events with filters
 * @route   GET /api/events
 * @access  Public
 */
exports.getEvents = async (req, res) => {
    try {
        const { status, organizer, limit } = req.query;

        const query = {};
        if (status) query.status = status;

        if (organizer) {
            // Check if organizer is a slug or ID
            if (organizer.match(/^[0-9a-fA-F]{24}$/)) {
                query.organizer = organizer;
            } else {
                // Find committee by slug
                const committee = await Committee.findOne({ slug: organizer });
                if (committee) {
                    query.organizer = committee._id;
                } else {
                    // Return empty if slug not found
                    return res.status(200).json({ success: true, count: 0, data: [] });
                }
            }
        }

        const events = await Event.find(query)
            .populate('organizer', 'name');

        // Auto-update status based on date and sort
        const now = new Date();
        now.setHours(0, 0, 0, 0); // Reset time for accurate date comparison

        const processedEvents = await Promise.all(events.map(async (event) => {
            const eventDate = new Date(event.date);
            eventDate.setHours(0, 0, 0, 0);
            
            if (event.status === 'upcoming' && eventDate < now) {
                event.status = 'completed';
                await event.save();
            }
            return event;
        }));

        // Custom Sort: Upcoming (ASC) then Completed (DESC)
        processedEvents.sort((a, b) => {
            if (a.status === 'upcoming' && b.status === 'completed') return -1;
            if (a.status === 'completed' && b.status === 'upcoming') return 1;

            const dateA = new Date(a.date);
            const dateB = new Date(b.date);

            if (a.status === 'upcoming') {
                return dateA - dateB; // Upcoming: closest first
            } else {
                return dateB - dateA; // Completed: most recent first
            }
        });

        const finalEvents = limit ? processedEvents.slice(0, parseInt(limit)) : processedEvents;

        res.status(200).json({
            success: true,
            count: finalEvents.length,
            data: finalEvents
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Delete an event
 * @route   DELETE /api/events/:id
 * @access  Private (Super Admin or Owner Committee Admin)
 */
exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Permission Check
        if (req.user.role === 'committee_admin' && req.user.assignedCommittee.toString() !== event.organizer.toString()) {
            return res.status(403).json({ message: 'Unauthorized: You can only delete events for your own committee' });
        }

        // Optional: Delete from Cloudinary if needed (requires public_id storage)
        // Since we only save URL, simple delete below:
        await event.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Event removed successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

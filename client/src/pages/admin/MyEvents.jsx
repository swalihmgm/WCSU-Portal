import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import ConfirmModal from '../../components/ui/ConfirmModal';

const MyEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    const [confirmModal, setConfirmModal] = useState({
        isOpen: false,
        eventId: null,
        eventTitle: ''
    });

    useEffect(() => {
        const fetchMyEvents = async () => {
            try {
                // Assuming the backend filters events based on the auth token
                // For committee admins, it should only return their events.
                // For super admins, it might return all or we can add a toggle.
                const res = await api.get('/events');
                if (res.data.success) {
                    setEvents(res.data.data);
                }
            } catch (error) {
                console.error("Error fetching events:", error);
                toast.error("Failed to load events");
            } finally {
                setLoading(false);
            }
        };

        fetchMyEvents();
    }, []);

    const handleDelete = (event) => {
        setConfirmModal({
            isOpen: true,
            eventId: event._id,
            eventTitle: event.title
        });
    };

    const confirmDelete = async () => {
        const { eventId } = confirmModal;
        setConfirmModal(prev => ({ ...prev, isOpen: false }));

        try {
            const res = await api.delete(`/events/${eventId}`);
            if (res.data.success) {
                toast.success("Event deleted successfully");
                setEvents(events.filter(event => event._id !== eventId));
            }
        } catch (error) {
            toast.error("Failed to delete event");
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-10 h-10 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">My Events</h1>
                <p className="text-slate-500 font-medium tracking-wide">Manage and monitor all your published events.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {events.length > 0 ? (
                    events.map((event) => (
                        <motion.div
                            key={event._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm group hover:shadow-xl hover:shadow-sky-500/5 transition-all duration-500"
                        >
                            <div className="aspect-[16/9] relative overflow-hidden">
                                <img
                                    src={event.posterUrl}
                                    alt={event.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-sky-600 shadow-sm">
                                    {event.status}
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-sky-500 transition-colors">{event.title}</h3>
                                <p className="text-slate-500 text-xs line-clamp-2 font-medium leading-relaxed mb-6">{event.description}</p>

                                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
                                            {event.organizer?.name?.[0]}
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{event.organizer?.name}</span>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(event)}
                                        className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center bg-white rounded-[2rem] border border-dashed border-slate-200">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-4">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        </div>
                        <h3 className="text-slate-900 font-bold">No events found</h3>
                        <p className="text-slate-400 text-sm mt-1">You haven't published any events yet.</p>
                    </div>
                )}
            </div>

            <ConfirmModal
                isOpen={confirmModal.isOpen}
                onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                onConfirm={confirmDelete}
                title="Delete Event?"
                message={`Are you sure you want to delete "${confirmModal.eventTitle}"? This action will permanently remove the event from the platform.`}
                confirmText="Delete Event"
                type="danger"
            />
        </div>
    );
};

export default MyEvents;

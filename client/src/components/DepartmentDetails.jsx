import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';
import EventsCarousel, { EventCard, EventModal } from './EventsCarousel';
import DigitalHub from './DigitalHub';

const DepartmentDetails = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('upcoming');
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [department, setDepartment] = useState(null);
    const [events, setEvents] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // 1. Fetch Department Profile (Committees and Departments are in same collection)
                const deptRes = await api.get(`/committees/${id}`);
                if (deptRes.data.success) {
                    setDepartment(deptRes.data.data);
                }

                // 2. Fetch Department specific events
                const eventsRes = await api.get(`/events?organizer=${id}`);
                if (eventsRes.data.success) {
                    setEvents(eventsRes.data.data);
                }
            } catch (error) {
                console.error("Error fetching department details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!department) {
        return (
            <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-6 text-center">
                <h2 className="text-3xl font-bold mb-4">Department Not Found</h2>
                <Link to="/" className="text-sky-500 font-bold hover:underline">Return to Home</Link>
            </div>
        );
    }

    const upcomingEvents = events.filter(e => e.status === 'upcoming');
    const conductedEvents = events.filter(e => e.status === 'completed');

    // Members partitioning
    const seniors = department.members?.filter(m => m.tier === 1 || m.tier === 2) || [];
    const assistants = department.members?.filter(m => m.tier === 3) || [];

    return (
        <div className="min-h-screen bg-gray-950 text-white pb-20">
            {/* Hero Section */}
            <header className="relative py-32 overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 w-full h-full z-0">
                    <img
                        src={department?.heroImage || "https://res.cloudinary.com/dwmnujf2u/image/upload/f_auto,q_auto/v1767962975/20251123_173008_uozhw2.jpg"}
                        alt="Background"
                        className="absolute inset-0 w-full h-full object-cover z-0"
                    />
                    <div className="absolute inset-0 bg-black/70 z-10"></div>
                </div>

                <div className="container mx-auto px-10 md:px-28 lg:px-40 text-center relative z-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl mx-auto"
                    >
                        <Link to="/" className="inline-flex items-center gap-2 text-sky-400 font-bold mb-8 hover:gap-3 transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                            Back to Home
                        </Link>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
                            {department.name}
                        </h1>
                        <p className="text-sky-400 font-bold tracking-widest uppercase text-sm mb-6">{department.motto}</p>
                        <p className="text-white/60 text-lg md:text-xl leading-relaxed font-light">
                            {department.description}
                        </p>
                    </motion.div>
                </div>
            </header>

            {/* Members Section */}
            <section className="py-24 container mx-auto px-10 md:px-28 lg:px-40">
                <div className="text-center mb-20 animate-fade-in-up">
                    <h2 className="text-sky-500 font-bold tracking-[0.3em] uppercase text-sm mb-3">FACULTY & LEADERSHIP</h2>
                    <h3 className="text-4xl font-black text-white">Guiding Minds</h3>
                </div>

                <div className="flex flex-col items-center gap-16">
                    {/* Chief Row */}
                    <div className="flex flex-wrap justify-center gap-12">
                        {seniors.map((member, i) => (
                            <div key={i} className="flex flex-col items-center text-center group">
                                <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-sky-500/30 p-1 mb-6 group-hover:border-sky-500 transition-all duration-500 group-hover:scale-105 shadow-[0_0_30px_rgba(14,165,233,0.1)]">
                                    <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500" />
                                </div>
                                <h4 className="text-xl md:text-2xl font-bold text-white mb-1">{member.name}</h4>
                                <p className="text-sky-400 font-bold tracking-widest uppercase text-[10px]">{member.role}</p>
                            </div>
                        ))}
                    </div>

                    {/* Assistants Row */}
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 mt-8">
                        {assistants.map((member, i) => (
                            <div key={i} className="flex flex-col items-center text-center group">
                                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-white/10 p-1 mb-4 group-hover:border-white/30 transition-all duration-500 group-hover:scale-105">
                                    <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500" />
                                </div>
                                <h4 className="text-lg font-bold text-white mb-1 group-hover:text-sky-400 transition-colors">{member.name}</h4>
                                <p className="text-white/40 tracking-widest uppercase text-[9px]">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Events Tab System */}
            <section className="py-24 bg-black/30">
                <div className="container mx-auto px-10 md:px-28 lg:px-40">
                    <div className="flex flex-col items-center mb-16">
                        <div className="inline-flex p-1 bg-white/5 rounded-full border border-white/10 mb-8 backdrop-blur-md">
                            <button
                                onClick={() => setActiveTab('upcoming')}
                                className={`px-8 py-2.5 rounded-full text-sm font-bold tracking-widest uppercase transition-all ${activeTab === 'upcoming' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-white/40 hover:text-white'
                                    }`}
                            >
                                Upcoming
                            </button>
                            <button
                                onClick={() => setActiveTab('conducted')}
                                className={`px-8 py-2.5 rounded-full text-sm font-bold tracking-widest uppercase transition-all ${activeTab === 'conducted' ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-white/40 hover:text-white'
                                    }`}
                            >
                                Conducted
                            </button>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {activeTab === 'upcoming' ? (
                            <motion.div
                                key="upcoming"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                            >
                                <EventsCarousel
                                    events={upcomingEvents}
                                    title="Academic Calendar"
                                    subtitle="Upcoming Activities"
                                    accent="Scholarly Events"
                                />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="conducted"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                            >
                                {conductedEvents.map((event, index) => (
                                    <EventCard
                                        key={event.id}
                                        event={event}
                                        index={index}
                                        onOpen={() => event.hasDetails && setSelectedEvent(event)}
                                    />
                                ))}
                                {conductedEvents.length === 0 && (
                                    <div className="col-span-full py-20 text-center text-white/20 font-bold italic">
                                        No past activities recorded yet.
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* Digital Hub Section (Scenario B) */}
            <DigitalHub customLinks={department.customLinks} />

            {/* Modal for detail view */}
            <AnimatePresence>
                {selectedEvent && (
                    <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default DepartmentDetails;

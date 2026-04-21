import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';
import EventsCarousel, { EventCard, EventModal } from './EventsCarousel';
import DigitalHub from './DigitalHub';

const SubcommitteeDetails = () => {
    const { committeeId } = useParams();
    const [activeTab, setActiveTab] = useState('upcoming');
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [committee, setCommittee] = useState(null);
    const [events, setEvents] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // 1. Fetch Committee Profile
                const committeeRes = await api.get(`/committees/${committeeId}`);
                if (committeeRes.data.success) {
                    setCommittee(committeeRes.data.data);
                }

                // 2. Fetch Committee specific events
                const eventsRes = await api.get(`/events?organizer=${committeeId}`);
                if (eventsRes.data.success) {
                    setEvents(eventsRes.data.data);
                }
            } catch (error) {
                console.error("Error fetching committee details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        // Scroll to top on mount
        window.scrollTo(0, 0);
    }, [committeeId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!committee) {
        return (
            <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-6 text-center">
                <h2 className="text-3xl font-bold mb-4">Committee Not Found</h2>
                <Link to="/" className="text-sky-500 font-bold hover:underline">Return to Home</Link>
            </div>
        );
    }

    const upcomingEvents = events.filter(e => e.status === 'upcoming');
    const conductedEvents = events.filter(e => e.status === 'completed');

    // Members partitioning
    const seniors = committee.members?.filter(m => m.tier === 1 || m.tier === 2) || [];
    const assistants = committee.members?.filter(m => m.tier === 3) || [];

    return (
        <div className="min-h-screen bg-gray-950 text-white pb-20">
            {/* 2. Hero Section */}
            <header className="relative py-32 overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 w-full h-full z-0">
                    <img
                        src={committee?.heroImage || "https://res.cloudinary.com/dwmnujf2u/image/upload/f_auto,q_auto/v1767962975/20251123_173008_uozhw2.jpg"}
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
                            {committee.name}
                        </h1>
                        <p className="text-sky-400 font-bold tracking-widest uppercase text-sm mb-6">{committee.motto}</p>
                        <p className="text-white/60 text-lg md:text-xl leading-relaxed font-light">
                            {committee.description}
                        </p>
                    </motion.div>
                </div>
            </header>

            {/* Members Section */}
            <section className="py-24 container mx-auto px-10 md:px-28 lg:px-40">
                <div className="text-center mb-20 animate-fade-in-up">
                    <h2 className="text-sky-500 font-bold tracking-[0.3em] uppercase text-sm mb-3">Our Team</h2>
                    <h3 className="text-4xl font-black text-white">Leading the Way</h3>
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

            {/* Events Tab System or Oversight Section */}
            {committee.slug === 'auditing-board' ? (
                <section className="py-24 bg-white/[0.02] border-y border-white/5">
                    <div className="container mx-auto px-10 md:px-28 lg:px-40">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-sky-500 font-bold tracking-[0.3em] uppercase text-sm mb-6">Organizational Oversight</h2>
                            <h3 className="text-4xl md:text-5xl font-black text-white mb-10">Financial Integrity & Transparency</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-sky-500/30 transition-all group">
                                    <div className="w-12 h-12 bg-sky-500/10 rounded-2xl flex items-center justify-center text-sky-500 mb-6 group-hover:scale-110 transition-transform">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
                                    </div>
                                    <h4 className="text-xl font-bold mb-4">Internal Audit</h4>
                                    <p className="text-white/40 leading-relaxed text-sm italic">
                                        "The Auditing Board meticulously examines the financial records of every subcommittee and department to ensure every rupee is accounted for and spent wisely."
                                    </p>
                                </div>

                                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-sky-500/30 transition-all group">
                                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 mb-6 group-hover:scale-110 transition-transform">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    </div>
                                    <h4 className="text-xl font-bold mb-4">Budget Approval</h4>
                                    <p className="text-white/40 leading-relaxed text-sm italic">
                                        "Working alongside the IT & PR wing, we review and approve budget proposals for all campus activities to maintain a sustainable and transparent economy."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            ) : (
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
                                        title="Current Agenda"
                                        subtitle="Upcoming Events"
                                        accent="Excitement Ahead"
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
                                            key={event._id || event.id}
                                            event={event}
                                            index={index}
                                            onOpen={() => setSelectedEvent(event)}
                                        />
                                    ))}
                                    {conductedEvents.length === 0 && (
                                        <div className="col-span-full py-20 text-center text-white/20 font-bold italic">
                                            No past events recorded yet.
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </section>
            )}

            {/* Digital Hub Section (Scenario B) */}
            <DigitalHub customLinks={committee.customLinks} />

            {/* Modal for detail view */}
            <AnimatePresence>
                {selectedEvent && (
                    <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
                )}
            </AnimatePresence>
        </div>
    );
};

export default SubcommitteeDetails;

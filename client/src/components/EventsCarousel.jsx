import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EventsCarousel = ({
    events,
    title = "Campus Events",
    subtitle = "What's Happening",
    accent = "at WCSU"
}) => {
    // Sample Data (Fallback)
    const sampleEvents = [
        {
            id: 1,
            title: "Tech Innovation Summit 2026",
            date: "JAN 15, 2026",
            posterUrl: "https://images.unsplash.com/photo-1540575861501-7c50817b833f?q=80&w=2070&auto=format&fit=crop",
            venue: "Main Auditorium",
            hasDetails: true,
            status: 'upcoming'
        },
        {
            id: 2,
            title: "Annual Sports Meet",
            date: "JAN 20, 2026",
            posterUrl: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=2069&auto=format&fit=crop",
            venue: "College Ground",
            hasDetails: true,
            status: 'upcoming'
        },
        {
            id: 3,
            title: "Inter-College Debate",
            date: "JAN 25, 2026",
            posterUrl: "https://images.unsplash.com/photo-1475721027187-402ad2989a3b?q=80&w=2070&auto=format&fit=crop",
            venue: "Seminar Hall",
            hasDetails: false,
            status: 'upcoming'
        },
        {
            id: 4,
            title: "Charity Foundation Day",
            date: "DEC 20, 2025",
            posterUrl: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2070&auto=format&fit=crop",
            venue: "Campus Plaza",
            hasDetails: true,
            status: 'completed'
        },
        {
            id: 5,
            title: "Alumni Meet 2025",
            date: "DEC 15, 2025",
            posterUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
            venue: "Grand Ballroom",
            hasDetails: false,
            status: 'completed'
        },
        {
            id: 6,
            title: "WCSU Arts Fest",
            date: "DEC 10, 2025",
            posterUrl: "https://images.unsplash.com/photo-1459749411177-042180ce673f?q=80&w=2070&auto=format&fit=crop",
            venue: "Arts Center",
            hasDetails: true,
            status: 'completed'
        }
    ];

    const allEvents = events || sampleEvents;

    // 1. Data Logic - The "Vanish" Rule
    const getFilteredEvents = () => {
        if (!allEvents || allEvents.length === 0) return [];

        const upcoming = allEvents
            .filter(e => e.status === 'upcoming')
            .sort((a, b) => new Date(a.date) - new Date(b.date));

        // If there are upcoming events, show ONLY them
        if (upcoming.length > 0) {
            return upcoming;
        }

        // If no upcoming events, show the 5 latest completed ones
        const completed = allEvents
            .filter(e => e.status === 'completed')
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        return completed;
    };

    // If events are passed directly (and not empty), use them. Otherwise, use filtered list (upcoming + recent).
    const displayEvents = (events && events.length > 0) ? events : getFilteredEvents();
    const [selectedEvent, setSelectedEvent] = useState(null);
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    // Auto-scroll logic for mobile
    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let scrollInterval;
        const startAutoScroll = () => {
            // Only auto-scroll on small screens (mobile)
            if (window.innerWidth >= 768) return;

            scrollInterval = setInterval(() => {
                const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
                if (scrollContainer.scrollLeft >= maxScroll - 5) {
                    scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    scrollContainer.scrollBy({ left: 300, behavior: 'smooth' });
                }
            }, 5000); // Slightly slower than executive for readability
        };

        startAutoScroll();

        // Pause on interaction
        const handleInteraction = () => clearInterval(scrollInterval);
        const handleInteractionEnd = () => startAutoScroll();

        scrollContainer.addEventListener('touchstart', handleInteraction);
        scrollContainer.addEventListener('touchend', handleInteractionEnd);
        scrollContainer.addEventListener('mousedown', handleInteraction);

        return () => {
            clearInterval(scrollInterval);
            scrollContainer.removeEventListener('touchstart', handleInteraction);
            scrollContainer.removeEventListener('touchend', handleInteractionEnd);
            scrollContainer.removeEventListener('mousedown', handleInteraction);
        };
    }, [displayEvents]);

    return (
        <section id="events" className="py-20 md:py-24 relative overflow-hidden">


            <div className="container mx-auto px-6 md:px-28 lg:px-40">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-8 md:gap-4">
                    <div className="text-center md:text-left animate-fade-in-up">
                        <h2 className="text-sky-500 font-bold tracking-[0.3em] uppercase text-[10px] md:text-sm mb-3 md:mb-4">{title}</h2>
                        <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-tight">
                            {subtitle} <br className="hidden md:block" /> <span className="text-white/40">{accent}</span>
                        </h3>
                    </div>

                    <div className="flex justify-center md:justify-end gap-3 md:gap-4">
                        <button
                            onClick={() => scroll('left')}
                            className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-sky-500 hover:border-sky-500 transition-all active:scale-95"
                        >
                            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-sky-500 hover:border-sky-500 transition-all active:scale-95"
                        >
                            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                        </button>
                    </div>
                </div>

                {/* Carousel Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-8 -mx-6 px-6 md:mx-0 md:px-0"
                >
                    {displayEvents.map((event, index) => (
                        <EventCard
                            key={event._id || event.id}
                            event={event}
                            index={index}
                            onOpen={() => setSelectedEvent(event)}
                        />
                    ))}
                    {displayEvents.length === 0 && (
                        <div className="py-20 text-center w-full text-white/20 font-bold italic">
                            No events to show
                        </div>
                    )}
                </div>
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedEvent && (
                    <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
                )}
            </AnimatePresence>
        </section>
    );
};

export { EventCard, EventModal };

const EventCard = ({ event, index, onOpen }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={onOpen}
            className="w-[280px] md:w-[340px] flex-shrink-0 aspect-[2/3] group relative rounded-2xl overflow-hidden snap-center select-none cursor-pointer"
        >
            {/* Poster Image (75% Height) */}
            <div className="h-[75%] w-full relative overflow-hidden">
                <img
                    src={event.posterUrl}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-60"></div>

                {/* Badges */}
                {event.status === 'completed' && (
                    <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full flex items-center gap-1 shadow-lg ring-1 ring-white/20">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Conducted</span>
                    </div>
                )}
            </div>

            {/* Card Info (25% Height) */}
            <div className="h-[25%] bg-white/5 backdrop-blur-md px-6 py-4 flex flex-col justify-center border-t border-white/5">
                <span className="text-sky-400 font-bold text-xs tracking-widest mb-1">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <h4 className="text-white font-bold text-lg leading-tight truncate mb-1 group-hover:text-sky-300 transition-colors">
                    {event.title}
                </h4>
                <div className="flex items-center gap-1.5 text-white/50 text-xs">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    {event.venue}
                </div>
            </div>

            {/* Hover Overlay for Details */}
            {event.hasDetails && (
                <div className="absolute inset-0 bg-sky-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border-2 border-sky-500/50 rounded-2xl"></div>
            )}
        </motion.div>
    );
};

const EventModal = ({ event, onClose }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-4xl bg-gray-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all shadow-lg backdrop-blur-md"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>

                <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                    <img src={event.posterUrl} alt={event.title} className="w-full h-full object-cover" />
                </div>

                <div className="w-full md:w-1/2 p-10 flex flex-col">
                    <div className="mb-6">
                        <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${event.status === 'upcoming' ? 'bg-sky-500 text-white' : 'bg-emerald-500 text-white'
                            }`}>
                            {event.status === 'upcoming' ? 'Registration Open' : 'Event Completed'}
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
                        {event.title}
                    </h2>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3 text-sky-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            <span className="font-bold">
                                {new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </span>
                        </div>
                        <div className="flex items-center gap-3 text-white/60">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            <span>{event.venue}</span>
                        </div>
                    </div>

                    <p className="text-white/40 leading-relaxed mb-10 overflow-y-auto max-h-32 no-scrollbar">
                        {event.description}
                    </p>

                    <button className="mt-auto w-full py-4 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-xl transition-all shadow-lg active:scale-[0.98]">
                        {event.status === 'upcoming' ? 'Register Now' : 'View Highlights'}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default EventsCarousel;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';
import { Link } from 'react-router-dom';
import { EventModal } from './EventsCarousel';

const ConductedPrograms = () => {
    const [programs, setPrograms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [selectedProgram, setSelectedProgram] = useState(null);
    const [visibleCount, setVisibleCount] = useState(12);

    useEffect(() => {
        const fetchConductedPrograms = async () => {
            try {
                // Fetch completed events
                const res = await api.get('/events?status=completed');
                if (res.data.success) {
                    const sortedPrograms = res.data.data.sort((a, b) => new Date(b.date) - new Date(a.date));
                    setPrograms(sortedPrograms);
                }
            } catch (error) {
                console.error("Error fetching conducted programs:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchConductedPrograms();
    }, []);

    const filteredPrograms = filter === 'all'
        ? programs
        : programs.filter(p => p.organizer?.name?.toLowerCase().includes(filter.toLowerCase()));

    const uniqueOrganizers = ['all', ...new Set(programs.map(p => p.organizer?.name).filter(Boolean))];

    if (loading) return (
        <section className="py-24 bg-[#030712] flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div>
        </section>
    );

    if (programs.length === 0) return null;

    return (
        <section id="conducted-programs" className="py-24 md:py-32 relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-28 lg:px-40">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-emerald-500 font-bold tracking-[0.3em] uppercase text-[10px] md:text-sm mb-3 md:mb-4">Concluded Excellence</h2>
                        <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight">
                            Conducted <br className="hidden md:block" />
                            <span className="text-white/40 italic">Programs</span>
                        </h3>
                    </div>

                    {/* Filter Pills - Horizontal Scrollable Row */}
                    <div className="w-full md:max-w-md lg:max-w-xl">
                        <div className="flex overflow-x-auto gap-2 pb-4 no-scrollbar touch-pan-x scroll-smooth">
                            <div className="flex flex-nowrap gap-2">
                                {uniqueOrganizers.map((org) => (
                                    <button
                                        key={org}
                                        onClick={() => {
                                            setFilter(org);
                                            setVisibleCount(12); // Reset count when filter changes
                                        }}
                                        className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${filter === org
                                            ? 'bg-emerald-500 text-white border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                                            : 'bg-white/5 text-white/40 border-white/5 hover:bg-white/10 hover:text-white'
                                            }`}
                                    >
                                        {org === 'all' ? 'All' : (org === 'Wafy Campus Students Union' ? 'Executive Committee' : org)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                    <AnimatePresence mode="popLayout">
                        {filteredPrograms.slice(0, visibleCount).map((program, index) => (
                            <motion.div
                                key={program._id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group cursor-pointer"
                                onClick={() => setSelectedProgram(program)}
                            >
                                <div className="relative aspect-square rounded-xl md:rounded-2xl overflow-hidden bg-white/5 border border-white/5 group-hover:border-emerald-500/50 transition-all duration-300 shadow-xl">
                                    <img
                                        src={program.posterUrl}
                                        alt={program.title}
                                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                                    />
                                    
                                    <div className="absolute inset-0 bg-emerald-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 backdrop-blur-[2px]">
                                        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-2 transform scale-75 group-hover:scale-100 transition-transform">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        </div>
                                        <p className="text-[10px] font-black text-white uppercase tracking-[0.2em] text-center line-clamp-1">View Details</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div className="mt-20 flex flex-col items-center gap-6">
                    {visibleCount < filteredPrograms.length && (
                        <button
                            onClick={() => setVisibleCount(prev => prev + 12)}
                            className="px-10 py-4 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white font-black text-xs uppercase tracking-[0.2em] rounded-xl transition-all border border-emerald-500/20"
                        >
                            See More Programs
                        </button>
                    )}
                    
                    <Link
                        to="/records"
                        className="inline-flex items-center gap-4 px-10 py-5 bg-white text-black font-black text-sm uppercase tracking-[0.2em] rounded-2xl hover:bg-emerald-500 hover:text-white transition-all group"
                    >
                        View Full Archive
                        <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>

            <AnimatePresence>
                {selectedProgram && (
                    <EventModal
                        event={selectedProgram}
                        onClose={() => setSelectedProgram(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default ConductedPrograms;

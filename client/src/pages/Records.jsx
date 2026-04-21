import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion, AnimatePresence } from 'framer-motion';

const Records = () => {
    const [archives, setArchives] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedYear, setSelectedYear] = useState(null);
    const [archiveDetail, setArchiveDetail] = useState(null);
    const [loadingDetail, setLoadingDetail] = useState(false);

    useEffect(() => {
        const fetchArchives = async () => {
            try {
                const res = await api.get('/settings/archives');
                setArchives(res.data.data);
            } catch (error) {
                console.error("Error fetching archives:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchArchives();
    }, []);

    const handleYearSelect = async (year) => {
        setSelectedYear(year);
        setLoadingDetail(true);
        try {
            const res = await api.get(`/settings/archives/${year}`);
            setArchiveDetail(res.data.data);
        } catch (error) {
            console.error("Error fetching archive details:", error);
        } finally {
            setLoadingDetail(false);
        }
    };

    if (loading) return <div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-12 h-12 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div></div>;

    return (
        <div className="min-h-screen bg-[#030712] text-white pt-32 pb-20">
            <div className="container mx-auto px-6">
                <header className="mb-20 text-center max-w-3xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase italic">
                        Legacies & <span className="text-sky-500">Records</span>
                    </h1>
                    <p className="text-blue-50/60 font-medium tracking-wide leading-relaxed">
                        Journey through the history of WCSU. Explore the past committees, their leaders, and the milestones that built our campus community.
                    </p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                    {/* Year Selection Sidebar */}
                    <div className="lg:col-span-1 space-y-4">
                        <h3 className="text-xs font-black text-sky-500 uppercase tracking-[0.3em] mb-6 px-4">Academic Years</h3>
                        <div className="flex lg:flex-col gap-3 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
                            {archives.length > 0 ? archives.map((archive) => (
                                <button
                                    key={archive._id}
                                    onClick={() => handleYearSelect(archive.academicYear)}
                                    className={`whitespace-nowrap px-6 py-4 rounded-2xl font-black text-sm tracking-widest transition-all text-left flex items-center justify-between border ${selectedYear === archive.academicYear
                                        ? 'bg-sky-500 border-sky-400 text-white shadow-[0_0_20px_rgba(14,165,233,0.3)]'
                                        : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    {archive.academicYear}
                                    {selectedYear === archive.academicYear && (
                                        <div className="w-2 h-2 bg-white rounded-full"></div>
                                    )}
                                </button>
                            )) : (
                                <p className="text-white/20 px-4 font-bold text-sm">No records available yet.</p>
                            )}
                        </div>
                    </div>

                    {/* Records Display Area */}
                    <div className="lg:col-span-3">
                        <AnimatePresence mode="wait">
                            {!selectedYear ? (
                                <motion.div
                                    key="placeholder"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="h-[400px] rounded-[3rem] border border-white/5 bg-white/[0.02] flex flex-col items-center justify-center text-center p-12"
                                >
                                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center text-sky-500 mb-6">
                                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </div>
                                    <h2 className="text-2xl font-bold text-white mb-2">Select a Year</h2>
                                    <p className="text-white/40 max-w-xs">Pick an academic year to see the committee members and activities from that period.</p>
                                </motion.div>
                            ) : loadingDetail ? (
                                <div key="loading" className="h-[400px] flex items-center justify-center"><div className="w-8 h-8 border-2 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div></div>
                            ) : (
                                <motion.div
                                    key="content"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-16"
                                >
                                    {/* Committee Members Grouped */}
                                    <section>
                                        <h2 className="text-3xl font-black mb-10 flex items-center gap-4">
                                            <span className="w-2 h-8 bg-sky-500 rounded-full"></span>
                                            Committee Members
                                        </h2>

                                        <div className="space-y-20">
                                            {archiveDetail?.committees.filter(c => c.members.length > 0).map((comm) => (
                                                <div key={comm._id} className="space-y-8">
                                                    <h3 className="text-xl font-black uppercase tracking-widest text-sky-400">
                                                        {comm.name === 'Wafy Campus Students Union' ? 'Executive Committee' : comm.name}
                                                    </h3>
                                                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                                                        {comm.members.map((member, idx) => (
                                                            <div key={idx} className="group flex flex-col items-center">
                                                                <div className="w-full aspect-square rounded-2xl overflow-hidden mb-4 border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-500">
                                                                    <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover" />
                                                                </div>
                                                                <div className="text-center">
                                                                    <h4 className="font-bold text-sm text-white/90 truncate w-full">{member.name}</h4>
                                                                    <p className="text-[10px] font-black text-sky-500/60 uppercase tracking-widest">{member.role}</p>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </section>

                                    {/* Past Activities - Instagram Style Grid */}
                                    <section>
                                        <h2 className="text-3xl font-black mb-10 flex items-center gap-4">
                                            <span className="w-2 h-8 bg-amber-500 rounded-full"></span>
                                            Key Activities
                                        </h2>

                                        <div className="space-y-16">
                                            {archiveDetail?.committees.filter(c => archiveDetail.events.some(e => e.organizerName === c.name)).map((comm) => (
                                                <div key={comm._id} className="space-y-8">
                                                    <div className="flex items-center gap-4 ml-2">
                                                        <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white/30 whitespace-nowrap">
                                                            {comm.name === 'Wafy Campus Students Union' ? 'Executive Committee' : comm.name}
                                                        </h3>
                                                        <div className="h-px w-full bg-white/5"></div>
                                                    </div>
                                                    
                                                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 md:gap-3">
                                                        {archiveDetail.events
                                                            .filter(event => event.organizerName === comm.name)
                                                            .map((event, idx) => (
                                                                <div key={idx} className="group relative aspect-square rounded-xl overflow-hidden bg-white/5 border border-white/5 transition-all duration-500 hover:border-amber-500/50 cursor-pointer">
                                                                    <img 
                                                                        src={event.posterUrl} 
                                                                        alt={event.title} 
                                                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                                                    />
                                                                    
                                                                    {/* Hover Info Overlay */}
                                                                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                                                                        <h4 className="text-[10px] font-black text-white uppercase tracking-widest line-clamp-2 mb-1">{event.title}</h4>
                                                                        <p className="text-[8px] text-white/40 font-bold uppercase">{new Date(event.date).getFullYear()}</p>
                                                                    </div>
                                                                </div>
                                                            ))
                                                        }
                                                    </div>
                                                </div>
                                            ))}

                                            {(!archiveDetail?.events || archiveDetail.events.length === 0) && (
                                                <div className="py-20 text-center bg-white/5 rounded-[3rem] border border-dashed border-white/10">
                                                    <p className="text-white/20 italic font-medium">No activity records captured for this year.</p>
                                                </div>
                                            )}
                                        </div>
                                    </section>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Records;

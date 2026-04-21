import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';

const ExecutivePanel = () => {
    const scrollRef = useRef(null);
    const [executiveData, setExecutiveData] = useState({
        academicYear: "2025-2026",
        members: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExecutiveData = async () => {
            try {
                const res = await api.get('/committees/main-union');
                if (res.data.success) {
                    const committee = res.data.data;
                    setExecutiveData(prev => ({
                        ...prev,
                        members: committee.members || []
                    }));
                }
            } catch (error) {
                console.error("Error fetching executive data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchExecutiveData();
    }, []);

    // Auto-scroll logic for mobile
    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let scrollInterval;
        const startAutoScroll = () => {
            scrollInterval = setInterval(() => {
                const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
                if (scrollContainer.scrollLeft >= maxScroll - 5) {
                    scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    scrollContainer.scrollBy({ left: 300, behavior: 'smooth' });
                }
            }, 4000);
        };

        startAutoScroll();

        // Pause on touch
        const handleTouch = () => clearInterval(scrollInterval);
        const handleTouchEnd = () => startAutoScroll();

        scrollContainer.addEventListener('touchstart', handleTouch);
        scrollContainer.addEventListener('touchend', handleTouchEnd);

        return () => {
            clearInterval(scrollInterval);
            scrollContainer.removeEventListener('touchstart', handleTouch);
            scrollContainer.removeEventListener('touchend', handleTouchEnd);
        };
    }, []);

    const tier1 = executiveData.members.filter(m => m.tier === 1);
    const tier2 = executiveData.members.filter(m => m.tier === 2);
    const tier3 = executiveData.members.filter(m => m.tier === 3);

    if (loading) return null;
    if (executiveData.members.length === 0) return null;

    return (
        <section id="executive" className="py-12 md:py-20 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">

                {/* Section Header */}
                <div className="text-center mb-8 md:mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sky-600 font-black text-[10px] md:text-sm uppercase tracking-[0.3em] mb-3"
                    >
                        Our Leadership
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-2xl md:text-5xl font-black text-white tracking-tight leading-tight"
                    >
                        Executive Committee <br className="md:hidden" /> <span className="text-sky-500 font-light">{executiveData.academicYear}</span>
                    </motion.h3>
                </div>

                {/* Pyramid Layout (Desktop) */}
                <div className="hidden md:flex flex-col gap-8">

                    {/* Tier 1: Top Leader */}
                    <div className="flex justify-center">
                        {tier1.map(member => (
                            <ExecutiveCard key={member._id} member={member} size="large" />
                        ))}
                    </div>

                    {/* Tier 2: Middle Leaders */}
                    <div className="flex flex-wrap justify-center gap-8">
                        {tier2.map(member => (
                            <ExecutiveCard key={member._id} member={member} size="medium" />
                        ))}
                    </div>

                    {/* Tier 3: Bottom Leaders */}
                    <div className="flex flex-wrap justify-center gap-6">
                        {tier3.map(member => (
                            <ExecutiveCard key={member._id} member={member} size="small" />
                        ))}
                    </div>
                </div>

                {/* Scrollable Layout (Mobile) */}
                <div
                    ref={scrollRef}
                    className="md:hidden flex gap-4 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar -mx-6 px-6"
                >
                    {executiveData.members.map(member => (
                        <div key={member._id} className="min-w-[260px] snap-center">
                            <ExecutiveCard member={member} size="medium" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ExecutiveCard = ({ member, size }) => {
    const sizeClasses = {
        large: "w-64 md:w-80",
        medium: "w-52 md:w-72",
        small: "w-full md:w-60"
    };

    const imageSize = {
        large: "w-40 h-40 md:w-56 md:h-56",
        medium: "w-32 h-32 md:w-48 md:h-48",
        small: "w-28 h-28 md:w-40 md:h-40"
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className={`${sizeClasses[size]} group relative flex flex-col items-center p-5 md:p-6 bg-white/5 backdrop-blur-md rounded-[2rem] shadow-2xl border border-white/10 transition-all duration-500 hover:shadow-[0_30px_60px_rgba(14,165,233,0.15)] hover:bg-white/10`}
        >
            {/* Background Accent Element */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-4/5 h-1/2 bg-sky-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

            {/* Image Container with Blue Curve */}
            <div className="relative mb-4 md:mb-6">
                {/* The "Subtle Blue Curved graphical element" */}
                <div className="absolute -bottom-2 -right-2 w-full h-full border-b-4 border-r-4 border-sky-500/20 rounded-full -z-0"></div>
                <div className="absolute -top-1 -left-1 w-full h-full border-t-2 border-l-2 border-sky-400/10 rounded-full -z-0 group-hover:scale-110 transition-transform duration-700"></div>

                <div className={`${imageSize[size]} relative z-10 rounded-full overflow-hidden border-4 border-white/10 shadow-xl transform group-hover:scale-105 transition-transform duration-500`}>
                    <img
                        src={member.photoUrl}
                        alt={member.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                </div>
            </div>

            {/* Member Info */}
            <div className="text-center relative z-10 w-full">
                {member.role && (
                    <p className="text-sky-400 font-black text-[10px] md:text-xs uppercase tracking-[0.2em] mb-1.5 md:mb-2 px-2 py-1 bg-sky-500/10 rounded-full inline-block border border-sky-500/20">
                        {member.role}
                    </p>
                )}
                {!member.role && (
                    <div className="h-4 md:h-6 mb-1.5 md:mb-2 text-sky-400 text-[10px] md:text-xs uppercase tracking-[0.2em] px-2 py-1 bg-sky-500/10 rounded-full inline-block border border-sky-500/20">Union Member</div> // Shortened to fit pill
                )}
                <h4 className="text-white font-bold text-base md:text-xl leading-snug group-hover:text-sky-400 transition-colors">
                    {member.name}
                </h4>
            </div>
        </motion.div>
    );
};

export default ExecutivePanel;

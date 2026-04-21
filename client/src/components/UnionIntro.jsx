import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const UnionIntro = () => {
    const [hoveredPillar, setHoveredPillar] = useState(null);

    const pillars = [
        { id: '01', title: 'Leadership', desc: 'Empowering students to take charge and lead with vision.' },
        { id: '02', title: 'Integrity', desc: 'Upholding the highest ethical standards in every action.' },
        { id: '03', title: 'Service', desc: 'Dedication to the welfare and growth of our community.' },
        { id: '04', title: 'Unity', desc: 'Fostering a brotherhood built on mutual respect.' }
    ];

    return (
        <section className="py-24 md:py-36 relative overflow-hidden bg-gray-950/20">
            {/* Dynamic Background Glow */}
            <motion.div 
                animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.05, 0.1, 0.05] 
                }}
                transition={{ duration: 10, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-500 rounded-full blur-[140px] -z-10"
            ></motion.div>
            
            <div className="container mx-auto px-6 md:px-28 lg:px-40">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center">
                        <motion.h2 
                            initial={{ opacity: 0, tracking: '0.5em' }}
                            whileInView={{ opacity: 1, tracking: '0.3em' }}
                            viewport={{ once: true }}
                            className="text-sky-500 font-bold uppercase text-[10px] md:text-sm mb-6 md:mb-8"
                        >
                            At the heart of excellence
                        </motion.h2>
                        
                        <motion.h3 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-[1] mb-12 md:mb-16"
                        >
                            Wafy Campus <span className="text-white/20 italic">Students' Union</span>
                        </motion.h3>

                        <div className="relative mb-20 md:mb-28">
                            {/* Interactive Parallax Quotes */}
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: -5 }}
                                className="absolute -top-12 -left-6 md:-left-16 w-20 h-20 md:w-32 md:h-32 text-sky-500/10 pointer-events-none"
                            >
                                <svg fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V10L12.017 10V9C12.017 7.34315 13.3601 6 15.017 6H19.017C20.6738 6 22.017 7.34315 22.017 9V15C22.017 16.6569 20.6738 18 19.017 18H17.017L17.017 21H14.017ZM5.017 21L5.017 18C5.017 16.8954 5.91239 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H6.017C5.46472 8 5.017 8.44772 5.017 9V10L3.017 10V9C3.017 7.34315 4.36015 6 6.017 6H10.017C11.6738 6 13.017 7.34315 13.017 9V15C13.017 16.6569 11.6738 18 10.017 18H8.017L8.017 21H5.017Z" />
                                </svg>
                            </motion.div>

                            <motion.p 
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="text-xl md:text-3xl text-white/70 leading-relaxed md:leading-[1.7] font-medium tracking-tight relative z-10"
                            >
                                The Wafy Campus Students’ Union (WCSU) at Kalikavu serves as the <motion.span whileHover={{ color: '#0ea5e9', scale: 1.1 }} className="text-white font-bold cursor-default transition-colors">heartbeat</motion.span> of our campus community. Built on the principles of leadership, integrity, and service, we are dedicated to fostering a vibrant environment where students can excel both academically and personally. 
                                <br /><br />
                                WCSU acts as a <motion.span whileHover={{ scale: 1.05 }} className="text-sky-400 font-bold underline underline-offset-8 decoration-sky-500/30 cursor-default inline-block">bridge</motion.span> between the student body and the administration, ensuring that every voice is heard and every talent is nurtured. From organizing large-scale cultural events to spearheading social initiatives, we strive to create a legacy of excellence and unity within the Wafy movement.
                            </motion.p>
                        </div>

                        {/* Interactive Pillars Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
                            {pillars.map((pillar) => (
                                <motion.div
                                    key={pillar.id}
                                    onMouseEnter={() => setHoveredPillar(pillar.id)}
                                    onMouseLeave={() => setHoveredPillar(null)}
                                    whileHover={{ y: -10 }}
                                    className="relative flex flex-col items-center p-6 rounded-3xl group cursor-pointer transition-all border border-transparent hover:border-white/5 hover:bg-white/5"
                                >
                                    <span className={`text-5xl md:text-7xl font-black mb-4 transition-all duration-500 ${hoveredPillar === pillar.id ? 'text-sky-500' : 'text-white/10'}`}>
                                        {pillar.id}
                                    </span>
                                    <span className={`text-xs md:text-sm font-black uppercase tracking-[0.2em] transition-colors duration-500 ${hoveredPillar === pillar.id ? 'text-white' : 'text-sky-500/60'}`}>
                                        {pillar.title}
                                    </span>
                                    
                                    {/* Tooltip-like description */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ 
                                            opacity: hoveredPillar === pillar.id ? 1 : 0, 
                                            y: hoveredPillar === pillar.id ? 0 : 10 
                                        }}
                                        className="absolute -bottom-16 left-0 right-0 pointer-events-none"
                                    >
                                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest leading-relaxed">
                                            {pillar.desc}
                                        </p>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UnionIntro;

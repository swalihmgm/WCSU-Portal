import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CommitteesSection = () => {
    const committees = [
        {
            id: 'fine-arts',
            name: 'Fine Arts',
            description: 'Unleashing creativity through music, drama, and visual arts.',
            color: 'from-pink-500 to-rose-600',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-3M9.707 3.293l3 3a1 1 0 010 1.414l-9 9a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414l9-9a1 1 0 011.414 0z"></path></svg>
            )
        },
        {
            id: 'literary',
            name: 'Literary Club',
            description: 'Fostering excellence in speech, debate, and creative writing.',
            color: 'from-amber-500 to-orange-600',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
            )
        },
        {
            id: 'research',
            name: 'Research Cell',
            description: 'Promoting academic inquiry and scientific exploration.',
            color: 'from-indigo-500 to-blue-600',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
            )
        },
        {
            id: 'garden',
            name: 'Garden Committee',
            description: 'Maintaining a green and sustainable campus environment.',
            color: 'from-emerald-500 to-green-600',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            )
        },
        {
            id: 'health',
            name: 'Health Department',
            description: 'Ensuring student wellness and medical awareness.',
            color: 'from-red-500 to-rose-600',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
            )
        },
        {
            id: 'store',
            name: 'Store Board',
            description: 'Managing student supplies and campus cooperative store.',
            color: 'from-sky-500 to-cyan-600',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            )
        },
        {
            id: 'it-pr',
            name: 'IT & PR',
            description: 'Leading the digital administration and public relations of WCSU.',
            color: 'from-blue-600 to-indigo-700',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
            )
        },
        {
            id: 'auditing-board',
            name: 'Auditing Board',
            description: 'Ensuring financial transparency and organizational integrity.',
            color: 'from-slate-700 to-slate-900',
            icon: (
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
            )
        }
    ];

    return (
        <section id="clubs" className="py-20 md:py-32 relative overflow-hidden">


            <div className="container mx-auto px-6 md:px-28 lg:px-40">
                <div className="text-center md:text-left mb-16 md:mb-20 animate-fade-in-up">
                    <h2 className="text-sky-500 font-bold tracking-[0.3em] uppercase text-[10px] md:text-sm mb-3 md:mb-4">Organizational Structure</h2>
                    <h3 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
                        Our Dedicated <br className="hidden md:block" />
                        <span className="text-white/40">Subcommittees</span>
                    </h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                    {committees.map((committee, index) => (
                        <motion.div
                            key={committee.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: index * 0.05,
                                duration: 0.5,
                                ease: "easeOut"
                            }}
                            viewport={{ once: true }}
                        >
                            <Link
                                to={`/committee/${committee.id}`}
                                className="group relative block h-full p-4 md:p-8 rounded-2xl md:rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-sky-500/30 transition-all duration-500 overflow-hidden backdrop-blur-sm shadow-xl"
                            >
                                {/* Glowing Background on Hover */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${committee.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-700`}></div>

                                <div className="relative z-10 flex flex-col h-full items-center text-center md:items-start md:text-left">
                                    <div className={`w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br ${committee.color} p-2 md:p-3.5 text-white mb-4 md:mb-8 shadow-lg group-hover:scale-110 md:group-hover:-rotate-6 transition-all duration-500 flex items-center justify-center`}>
                                        {committee.icon}
                                    </div>

                                    <h4 className="text-sm md:text-xl font-black text-white mb-2 md:mb-3 group-hover:text-sky-400 transition-colors">
                                        {committee.name}
                                    </h4>

                                    <p className="text-white/40 text-[10px] md:text-xs font-medium leading-relaxed mb-6 md:mb-8 flex-grow">
                                        {committee.description}
                                    </p>

                                    <div className="flex items-center gap-2 text-sky-500 text-[9px] md:text-[10px] font-black tracking-[0.2em] uppercase md:opacity-0 md:group-hover:opacity-100 md:translate-x-[-10px] md:group-hover:translate-x-0 transition-all duration-500">
                                        Explore
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CommitteesSection;

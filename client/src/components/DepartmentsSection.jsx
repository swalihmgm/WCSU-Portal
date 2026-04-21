import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const DepartmentsSection = () => {
    const departments = [
        {
            id: 'theology',
            name: 'Usooludheen',
            arabicName: 'قسم الأصول الدين',
            motto: 'Faith in Knowledge, Knowledge in Action.',
            description: 'Exploring the depths of spiritual wisdom and divine principles.',
            color: 'from-amber-900/80 to-amber-600/20',
            image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2666&auto=format&fit=crop",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
            )
        },
        {
            id: 'language',
            name: 'Language and Civilization',
            arabicName: 'قسم اللغات',
            motto: 'Connecting Worlds through Words.',
            description: 'Mastering classical and modern literature across global languages.',
            color: 'from-sky-900/80 to-sky-600/20',
            image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2666&auto=format&fit=crop",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path></svg>
            )
        },
        {
            id: 'jurisprudence',
            name: 'Jurisprudence',
            arabicName: 'قسم الفقه',
            motto: 'Justice, Integrity, Wisdom.',
            description: 'Studying the framework of law and ethical governance.',
            color: 'from-emerald-900/80 to-emerald-600/20',
            image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2666&auto=format&fit=crop",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg>
            )
        }
    ];

    return (
        <section className="py-20 md:py-32 relative overflow-hidden">


            <div className="container mx-auto px-6 md:px-28 lg:px-40 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 md:mb-20 gap-8">
                    <div className="text-center md:text-left max-w-2xl animate-fade-in-up">
                        <h2 className="text-sky-500 font-bold tracking-[0.4em] uppercase text-[10px] md:text-xs mb-3 md:mb-4">Academic Excellence</h2>
                        <h3 className="font-serif text-3xl md:text-6xl font-black text-white leading-tight">
                            Campus <br />
                            <span className="text-white/30 italic">Departments</span>
                        </h3>
                    </div>
                    <p className="text-white/30 text-sm max-w-xs font-light tracking-wide border-l border-white/10 pl-6 hidden md:block">
                        Fostering deep scholarly inquiry through our specialized academic wings.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {departments.map((dept, index) => (
                        <motion.div
                            key={dept.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <Link
                                to={`/department/${dept.id}`}
                                className="group relative block h-[380px] md:h-[450px] rounded-[2rem] md:rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-sky-500/20 transition-all duration-700 overflow-hidden backdrop-blur-md"
                            >
                                {/* Background Image */}
                                <div className="absolute inset-0 z-0">
                                    <img
                                        src={dept.image}
                                        alt={dept.name}
                                        className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gray-950/80 group-hover:bg-gray-950/60 transition-colors duration-700"></div>
                                </div>

                                {/* Department Theme Gradient Overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-b ${dept.color} opacity-0 group-hover:opacity-100 transition-opacity duration-1000 mix-blend-overlay z-10`}></div>

                                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between z-10">
                                    <div className="space-y-4">
                                        <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center text-sky-400 mb-6 group-hover:scale-110 transition-transform duration-500">
                                            {dept.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-serif text-3xl md:text-4xl font-black text-white tracking-tight mb-2">
                                                {dept.name}
                                            </h4>
                                            <p className="text-white/40 font-serif italic text-sm">{dept.motto}</p>
                                        </div>
                                        <div className="w-12 h-1 bg-sky-500/50 rounded-full"></div>
                                    </div>

                                    <div className="space-y-6">
                                        <p className="text-white/50 text-xs md:text-sm leading-relaxed font-light group-hover:text-white/80 transition-colors">
                                            {dept.description}
                                        </p>
                                        <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-sky-500 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:translate-x-[-10px] md:group-hover:translate-x-0 transition-all duration-500">
                                                Explore
                                            </span>
                                            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-sky-500 group-hover:border-sky-500 transition-all duration-500">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                                </svg>
                                            </div>
                                        </div>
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

export default DepartmentsSection;

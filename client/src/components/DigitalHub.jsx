import React from 'react';
import { motion } from 'framer-motion';

const DigitalHub = ({ customLinks }) => {
    // Default Union Links for Scenario A (Home Page)
    const defaultLinks = {
        journal: {
            title: "Campus Journal",
            subtitle: "Academic Excellence",
            description: "The official academic and creative blog of Wafy Campus. Insights, stories, and scholarly articles from our student community.",
            url: "https://campusjournal.in",
            logo: "https://i0.wp.com/campusjournal.in/wp-content/uploads/2024/10/cropped-91.png?fit=5439%2C1710&ssl=1",
            cta: "Read Journal"
        },
        social: {
            title: "Social Media Hub",
            subtitle: "Wafy Campus Students Union Connect",
            description: "Experience the pulse of our campus life. Follow us on Instagram, Facebook and YouTube for the latest event highlights and stories.",
            url: "https://www.instagram.com/wcsu_official/?hl=en",
            cta: "View Feed"
        }
    };

    // Logic for Scenario B (Subcommittee/Dynamic Pages)
    // If customLinks is passed and empty, render nothing.
    if (customLinks && Object.keys(customLinks).length === 0) {
        return null;
    }

    // Determine which links to use
    const activeLinks = customLinks || defaultLinks;

    return (
        <section className="py-20 md:py-24 overflow-hidden">
            <div className="container mx-auto px-6 md:px-28 lg:px-40">
                <div className="grid grid-cols-2 gap-3 md:gap-12">

                    {/* Journal Card: Scenario A/B */}
                    <motion.a
                        href={activeLinks.journal.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02, y: -5 }}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="group relative block p-1 bg-gradient-to-br from-white/10 to-transparent rounded-3xl overflow-hidden"
                    >
                        <div className="relative h-full bg-white p-4 md:p-10 rounded-[1.4rem] flex flex-col justify-between">
                            <div>
                                <div className="mb-3 md:mb-6">
                                    <img
                                        src={activeLinks.journal.logo}
                                        alt="Campus Journal Logo"
                                        className="h-6 md:h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500"
                                    />
                                </div>
                                <h4 className="font-serif text-sky-600 font-bold tracking-[0.2em] uppercase text-[8px] md:text-xs mb-1 md:mb-2">
                                    {activeLinks.journal.subtitle}
                                </h4>
                                <h3 className="font-serif text-lg md:text-5xl font-black text-gray-900 leading-tight mb-2 md:mb-4">
                                    {activeLinks.journal.title}
                                </h3>
                                <p className="font-serif text-gray-600 text-[9px] md:text-lg leading-relaxed max-w-sm italic line-clamp-2 md:line-clamp-none">
                                    "{activeLinks.journal.description}"
                                </p>
                            </div>

                            <div className="mt-4 md:mt-8 flex items-center gap-3 md:gap-4 text-gray-900 font-bold group-hover:text-sky-500 transition-colors">
                                <span className="uppercase tracking-[0.3em] text-[8px] md:text-[10px]">{activeLinks.journal.cta}</span>
                                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-sky-500 group-hover:border-sky-500 group-hover:text-white transition-all duration-500">
                                    <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                </div>
                            </div>
                        </div>
                    </motion.a>

                    {/* Social Hub Card */}
                    <div className="group relative block p-1 bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl overflow-hidden shadow-2xl shadow-sky-500/10">
                        <div className="relative h-full bg-gray-950 p-4 md:p-10 rounded-[1.4rem] flex flex-col justify-between">
                            {/* Abstract background glow */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-[100px] -z-10 group-hover:bg-sky-500/20 transition-all"></div>

                            <div>
                                <div className="flex gap-2 md:gap-4 mb-3 md:mb-6">
                                    <a href="https://www.instagram.com/wcsu_official/?hl=en" target="_blank" rel="noopener noreferrer" className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500 hover:bg-sky-500 hover:text-white transition-all duration-500">
                                        <svg className="w-4 h-4 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                                    </a>
                                    <a href="https://www.facebook.com/4campusevents/?ref=pl_edit_xav_ig_profile_page_web#" target="_blank" rel="noopener noreferrer" className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500 hover:bg-sky-500 hover:text-white transition-all duration-500">
                                        <svg className="w-4 h-4 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.14h-3v4h3v12h5v-12h3.85l.42-4z" /></svg>
                                    </a>
                                    <a href="https://www.youtube.com/@wafycampuskalikavu8451" target="_blank" rel="noopener noreferrer" className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500 hover:bg-sky-500 hover:text-white transition-all duration-500">
                                        <svg className="w-4 h-4 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                                    </a>
                                </div>
                                <h4 className="font-sans text-sky-400 font-bold tracking-[0.2em] uppercase text-[8px] md:text-xs mb-1 md:mb-2">
                                    {activeLinks.social.subtitle}
                                </h4>
                                <h3 className="font-sans text-lg md:text-5xl font-black text-white leading-tight mb-2 md:mb-4">
                                    {activeLinks.social.title}
                                </h3>
                                <p className="font-sans text-white/50 text-[9px] md:text-lg leading-relaxed max-w-sm line-clamp-2 md:line-clamp-none">
                                    {activeLinks.social.description}
                                </p>
                            </div>

                            <a href="https://www.instagram.com/wcsu_official/?hl=en" target="_blank" rel="noopener noreferrer" className="mt-4 md:mt-8 flex items-center gap-3 md:gap-4 text-white font-bold hover:text-sky-400 transition-colors">
                                <span className="uppercase tracking-[0.3em] text-[8px] md:text-[10px]">{activeLinks.social.cta}</span>
                                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-sky-500 group-hover:border-sky-500 transition-all duration-500">
                                    <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                </div>
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default DigitalHub;

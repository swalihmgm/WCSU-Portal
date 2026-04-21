import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { name: 'Home', link: 'home' },
        { name: 'Records', link: '/records', type: 'route' },
        { name: 'Events', link: 'events' },
        { name: 'Programs', link: 'conducted-programs' },
        { name: 'Executive', link: 'executive' },
        { name: 'Clubs', link: 'clubs' }
    ];

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl py-4 shadow-2xl border-b border-white/5' : 'bg-transparent py-6'
                    }`}
            >
                <div className="container mx-auto px-6 flex justify-between items-center">
                    {/* Logo */}
                    <div className="text-white font-black text-2xl tracking-tighter cursor-pointer group flex items-center gap-1">
                        <span className="bg-sky-500 w-2 h-8 rounded-full group-hover:h-4 transition-all"></span>
                        <span className="md:hidden">WCSU</span>
                        <span className="hidden md:inline">Wafy Campus Students Union</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-10">
                        {menuItems.map((item) => (
                            item.type === 'route' ? (
                                <Link
                                    key={item.name}
                                    to={item.link}
                                    className="text-blue-50/60 hover:text-sky-400 text-[10px] lg:text-xs font-bold tracking-[0.2em] transition-all uppercase"
                                >
                                    {item.name}
                                </Link>
                            ) : (
                                <a
                                    key={item.name}
                                    href={window.location.pathname === '/' ? `#${item.link}` : `/#${item.link}`}
                                    className="text-blue-50/60 hover:text-sky-400 text-[10px] lg:text-xs font-bold tracking-[0.2em] transition-all uppercase"
                                >
                                    {item.name}
                                </a>
                            )
                        ))}
                        <Link
                            to={user ? "/admin/dashboard" : "/login"}
                            className="px-6 py-2 rounded-full border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-widest hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all duration-300 backdrop-blur-sm"
                        >
                            {user ? 'Dashboard' : 'Login'}
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="flex flex-col gap-1.5 p-2"
                        >
                            <div className="w-8 h-0.5 bg-sky-500"></div>
                            <div className="w-5 h-0.5 bg-white ml-auto"></div>
                            <div className="w-8 h-0.5 bg-sky-500"></div>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex flex-col p-8"
                    >
                        <div className="flex justify-between items-center mb-20">
                            <div className="text-white font-black text-2xl tracking-tighter">
                                <span>WCSU</span>
                            </div>
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="flex flex-col space-y-8">
                            {menuItems.map((item, i) => (
                                item.type === 'route' ? (
                                    <motion.div
                                        key={item.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 + i * 0.1 }}
                                    >
                                        <Link
                                            to={item.link}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="text-4xl font-black text-white hover:text-sky-500 transition-colors uppercase tracking-tighter"
                                        >
                                            {item.name}
                                        </Link>
                                    </motion.div>
                                ) : (
                                    <motion.a
                                        key={item.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 + i * 0.1 }}
                                        href={window.location.pathname === '/' ? `#${item.link}` : `/#${item.link}`}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="text-4xl font-black text-white hover:text-sky-500 transition-colors uppercase tracking-tighter"
                                    >
                                        {item.name}
                                    </motion.a>
                                )
                            ))}
                        </div>

                        <div className="mt-auto">
                            <Link
                                to={user ? "/admin/dashboard" : "/login"}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block text-center w-full py-5 bg-sky-500 text-white font-black rounded-2xl text-lg uppercase tracking-widest shadow-lg shadow-sky-500/20"
                            >
                                {user ? 'Go to Dashboard' : 'Student Login'}
                            </Link>
                            <p className="text-white/20 text-center mt-8 text-xs font-bold tracking-[0.2em] uppercase">
                                Wafy Campus Students Union © 2026
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;

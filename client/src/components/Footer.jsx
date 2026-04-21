import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer id="footer" className="relative pt-20 pb-10 overflow-hidden border-t border-white/5 bg-slate-950">


            <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Col 1: About */}
                    <div className="space-y-6">
                        <div className="text-white font-black text-2xl tracking-tighter flex items-center gap-1">
                            <span className="text-xl md:text-2xl whitespace-nowrap">
                                Wafy Campus Students Union
                            </span>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-start gap-4 text-gray-400 group">
                                <span className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-sky-500/10 group-hover:text-sky-400 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                </span>
                                <p className="text-sm leading-relaxed">
                                    Wafy Campus,<br />
                                    Kalikavu, Malappuram<br />
                                    Kerala, India
                                </p>
                            </div>
                            <div className="flex items-start gap-4 text-gray-400 group">
                                <span className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-sky-500/10 group-hover:text-sky-400 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                </span>
                                <a href="mailto:wafycampusunion@gmail.com" className="text-sm hover:text-sky-400 transition-colors">wafycampusunion@gmail.com</a>
                            </div>
                        </div>
                    </div>

                    {/* Col 2: Quick Links */}
                    <div>
                        <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'Departments', 'Events', 'Gallery'].map((link) => (
                                <li key={link}>
                                    <Link to="/" className="text-gray-400 hover:text-sky-400 text-sm font-medium transition-colors flex items-center gap-2 group">
                                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500/20 group-hover:bg-sky-400 transition-colors"></span>
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3: Resources */}
                    <div>
                        <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">Resources</h4>
                        <ul className="space-y-4">
                            {['Grievance Box', 'Downloads', 'Archives'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-gray-400 hover:text-sky-400 text-sm font-medium transition-colors flex items-center gap-2 group">
                                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500/20 group-hover:bg-sky-400 transition-colors"></span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <Link to="/login" className="text-gray-400 hover:text-sky-400 text-sm font-medium transition-colors flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500/20 group-hover:bg-sky-400 transition-colors"></span>
                                    Admin Login
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Col 4: Socials */}
                    <div>
                        <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8">Connect With Us</h4>
                        <div className="flex gap-4">
                            {[
                                { name: 'Instagram', link: 'https://www.instagram.com/wcsu_official/?hl=en', icon: <><path d="M7 2H17C19.7614 2 22 4.23858 22 7V17C22 19.7614 19.7614 22 17 22H7C4.23858 22 2 19.7614 2 17V7C2 4.23858 4.23858 2 7 2Z" /><path d="M16 11.37C16.1234 12.2022 15.9813 13.0522 15.5938 13.799C15.2063 14.5458 14.5931 15.1514 13.8416 15.5297C13.0901 15.9079 12.2384 16.0396 11.4078 15.9059C10.5771 15.7723 9.80977 15.3801 9.21484 14.7852C8.61991 14.1902 8.22773 13.4229 8.09406 12.5922C7.9604 11.7615 8.09206 10.9099 8.47032 10.1584C8.84858 9.40688 9.45418 8.79373 10.201 8.40624C10.9478 8.01875 11.7978 7.87659 12.63 8" /><path d="M17.5 6.5H17.51" /></> },
                                { name: 'Facebook', link: 'https://www.facebook.com/4campusevents/?ref=pl_edit_xav_ig_profile_page_web#', icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path> },
                                { name: 'YouTube', link: 'https://www.youtube.com/@wafycampuskalikavu8451', icon: <><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.33 29 29 0 00-.46-5.33z" /><path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z" /></> }
                            ].map((social) => (
                                <a
                                    key={social.name}
                                    href={social.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:bg-sky-500 hover:text-white hover:border-sky-500 hover:scale-110 hover:-rotate-6 transition-all duration-500"
                                    aria-label={social.name}
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                        {social.icon}
                                    </svg>
                                </a>
                            ))}
                        </div>
                        <div className="mt-8 p-6 rounded-3xl bg-white/[0.02] border border-white/5">
                            <p className="text-xs text-gray-500 leading-relaxed font-medium">
                                Stay updated with the latest campus news and announcements through our social channels.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                        © 2025 Wafy Campus Students Union
                    </p>
                    <p className="text-gray-500 text-xs font-bold leading-relaxed uppercase tracking-widest">
                        Developed by <a href="https://orbitzag.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sky-500/80 hover:text-sky-400 transition-colors cursor-pointer tracking-tighter">OrbitZag</a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

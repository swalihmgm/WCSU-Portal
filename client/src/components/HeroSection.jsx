import React from 'react';

const HeroSection = () => {
    return (
        <div id="home" className="relative w-full min-h-[100dvh] flex flex-col justify-between bg-gray-900 overflow-hidden">
            {/* Background Image with Dark Overlay - Absolute */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://res.cloudinary.com/dwmnujf2u/image/upload/f_auto,q_auto/v1767962975/20251123_173008_uozhw2.jpg"
                    alt="College Campus"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/70 z-10"></div>
            </div>

            {/* Spacer for Fixed Navbar */}
            <div className="w-full h-20 shrink-0"></div>

            {/* Main Content */}
            <div className="relative z-20 flex-grow flex items-center py-12 md:py-0">
                <div className="container mx-auto px-6 md:px-24 lg:px-40 flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12">

                    {/* Left Side: Text & Buttons */}
                    <div className="w-full md:w-1/2 text-center md:text-left animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tighter drop-shadow-2xl leading-[1.1]">
                            Wafy Campus <br />
                            <span className="text-sky-400 text-glow-blue">Students Union</span>
                        </h1>

                        <p className="text-lg md:text-xl text-blue-50/80 font-light tracking-wide max-w-xl mb-10 leading-relaxed mx-auto md:mx-0">
                            Empowering voices, fostering community, and creating unforgettable experiences for every student.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <button className="group relative px-10 py-4 bg-sky-500 text-white font-black rounded-2xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(14,165,233,0.4)] active:scale-95">
                                <span className="relative z-10 flex items-center justify-center gap-2 text-lg uppercase tracking-widest">
                                    Join Union
                                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                </span>
                            </button>

                            <a
                                href="#events"
                                className="group px-10 py-4 bg-white/5 border-2 border-white/10 text-white font-bold rounded-2xl transition-all hover:bg-white/10 hover:border-sky-400 hover:scale-105 backdrop-blur-md active:scale-95 flex items-center justify-center"
                            >
                                <span className="flex items-center justify-center gap-2 text-lg uppercase tracking-widest leading-none">
                                    Events
                                </span>
                            </a>


                        </div>
                    </div>

                    {/* Right Side: Union Logo */}
                    <div className="w-full md:w-1/2 flex justify-center md:justify-end animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        <div className="relative group scale-90 sm:scale-100 md:scale-110">
                            {/* Decorative background glow */}
                            <div className="absolute -inset-10 bg-sky-500/20 rounded-full blur-3xl group-hover:bg-sky-500/30 transition-all duration-700"></div>

                            <img
                                src="https://res.cloudinary.com/dwmnujf2u/image/upload/v1767957615/logo_campus_copy_2_mciplp.png"
                                alt="Student Union Logo"
                                className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-full md:max-w-xl lg:max-w-3xl object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-transform duration-700 hover:scale-105"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Strong bottom shadow for seamless section blending */}
            <div className="absolute bottom-0 left-0 w-full h-32 md:h-48 bg-gradient-to-t from-[#030712] via-[#030712]/80 to-transparent z-10 pointer-events-none"></div>
        </div>
    );
};

export default HeroSection;

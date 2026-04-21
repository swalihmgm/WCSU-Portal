import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const result = await login(username, password);

        if (result.success) {
            toast.success('Welcome back!');
            navigate('/admin');
        } else {
            toast.error(result.message);
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 -left-20 w-96 h-96 bg-sky-500/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
                    <div className="text-center mb-10">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <span className="bg-sky-500 w-2 h-8 rounded-full"></span>
                            <span className="text-white font-black text-2xl tracking-tighter">WCSU Admin</span>
                        </div>
                        <p className="text-white/40 text-sm font-medium tracking-wide uppercase">Secure Management Portal</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-white/60 text-xs font-black uppercase tracking-[0.2em] mb-2 ml-1">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-sky-500/50 focus:bg-white/[0.08] transition-all placeholder:text-white/10"
                                placeholder="Enter admin username"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-white/60 text-xs font-black uppercase tracking-[0.2em] mb-2 ml-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-sky-500/50 focus:bg-white/[0.08] transition-all placeholder:text-white/10"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-sky-500 hover:bg-sky-400 text-white font-black py-5 rounded-2xl transition-all shadow-lg shadow-sky-500/20 active:scale-95 disabled:opacity-50 disabled:active:scale-100 uppercase tracking-widest text-sm mt-4"
                        >
                            {isLoading ? 'Authenticating...' : 'Sign In to Portal'}
                        </button>
                    </form>

                    <p className="text-center text-white/20 text-[10px] mt-10 font-bold uppercase tracking-[0.2em]">
                        Authorized Access Only • WCSU IT Board
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default LoginPage;

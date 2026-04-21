import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const getRelativeTime = (date) => {
    const now = new Date();
    const then = new Date(date);
    const diffInSeconds = Math.floor((now - then) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
};

const StatCard = ({ label, value, icon, color }) => (
    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden relative group">
        <div className={`absolute top-0 right-0 w-32 h-32 ${color} opacity-[0.03] rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110 duration-500`}></div>
        <div className="relative flex items-start justify-between">
            <div>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-3">{label}</p>
                <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{value}</h3>
            </div>
            <div className={`w-14 h-14 ${color.replace('bg-', 'bg-').replace('/10', '/5')} rounded-2xl flex items-center justify-center ${color.replace('bg-', 'text-').replace('/10', '')}`}>
                {icon}
            </div>
        </div>
    </div>
);

const AdminDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        totalEvents: 0,
        upcomingEvents: 0,
        totalMembers: 0,
    });
    const [recentActivity, setRecentActivity] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Fetch events for count
                const eventsRes = await api.get('/events');
                const allEvents = eventsRes.data.data || [];

                // Fetch committee to count members
                let memberCount = 0;
                let committeeId = user?.assignedCommittee;

                // Super Admin defaults to main union stats
                if (user?.role === 'super_admin' && !committeeId) {
                    committeeId = 'main-union';
                }

                if (committeeId) {
                    const committeeRes = await api.get(`/committees/${committeeId}`);
                    memberCount = committeeRes.data.data?.members?.length || 0;
                }

                setStats({
                    totalEvents: allEvents.length,
                    upcomingEvents: allEvents.filter(e => e.status === 'upcoming').length,
                    totalMembers: memberCount,
                });
                setRecentActivity(allEvents.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3));
            } catch (error) {
                console.error("Error fetching dashboard stats:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchStats();
        }
    }, [user]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-12 h-12 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-10">
            <header>
                <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Welcome Back, {user?.username}!</h1>
                <p className="text-slate-500 font-medium tracking-wide">Here's what's happening at WCSU today.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    label="Upcoming Events"
                    value={stats.upcomingEvents}
                    color="bg-sky-500/10 text-sky-500"
                    icon={<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                />
                <StatCard
                    label="Team Members"
                    value={stats.totalMembers}
                    color="bg-indigo-500/10 text-indigo-500"
                    icon={<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
                />
                <StatCard
                    label="Total Events"
                    value={stats.totalEvents}
                    color="bg-emerald-500/10 text-emerald-500"
                    icon={<svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                        <span className="w-1.5 h-6 bg-sky-500 rounded-full"></span>
                        Recent Activity
                    </h3>
                    <div className="space-y-6">
                        {recentActivity.length > 0 ? recentActivity.map((activity) => (
                            <div key={activity._id} className="flex gap-4 group">
                                <div className="w-2 h-2 rounded-full bg-slate-200 mt-2 transition-colors group-hover:bg-sky-500"></div>
                                <div>
                                    <p className="text-sm text-slate-600 font-medium">
                                        New event "<span className="text-slate-900 font-bold">{activity.title}</span>" published by {activity.organizer?.name === 'Wafy Campus Students Union' ? 'Executive Committee' : activity.organizer?.name || 'Union'}.
                                    </p>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                                        {getRelativeTime(activity.createdAt)}
                                    </p>
                                </div>
                            </div>
                        )) : (
                            <p className="text-sm text-slate-400 font-bold italic">No recent activity</p>
                        )}
                    </div>
                </div>

                <div className="bg-slate-900 p-8 rounded-[2rem] shadow-xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-sky-500/5 blur-3xl rounded-full translate-x-1/2 translate-y-1/2"></div>
                    <div className="relative">
                        <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <Link to="/admin/create-event" className="bg-white/5 hover:bg-white/10 border border-white/5 p-6 rounded-3xl transition-all group/btn">
                                <div className="w-10 h-10 bg-sky-500/10 rounded-2xl flex items-center justify-center text-sky-400 mb-4 group-hover/btn:scale-110 transition-transform">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                </div>
                                <p className="text-white text-xs font-bold uppercase tracking-widest">New Event</p>
                            </Link>
                            {user?.role === 'super_admin' && (
                                <Link to="/admin/users" className="bg-white/5 hover:bg-white/10 border border-white/5 p-6 rounded-3xl transition-all group/btn">
                                    <div className="w-10 h-10 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 mb-4 group-hover/btn:scale-110 transition-transform">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                                    </div>
                                    <p className="text-white text-xs font-bold uppercase tracking-widest">Add User</p>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;

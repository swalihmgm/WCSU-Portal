import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const CreateEvent = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [committees, setCommittees] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        date: '',
        venue: '',
        description: '',
        organizer: user?.role === 'committee_admin' ? user.assignedCommittee : '',
    });

    const [poster, setPoster] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (user?.role === 'super_admin') {
            const fetchCommittees = async () => {
                try {
                    const res = await api.get('/committees');
                    if (res.data.success) {
                        setCommittees(res.data.data);
                    }
                } catch (error) {
                    console.error("Error fetching committees:", error);
                    toast.error("Failed to load committees");
                }
            };
            fetchCommittees();
        }
    }, [user]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPoster(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!poster) {
            return toast.error("Please upload an event poster");
        }

        setIsSubmitting(true);

        try {
            const data = new FormData();
            data.append('title', formData.title);
            data.append('date', formData.date);
            data.append('venue', formData.venue);
            data.append('description', formData.description);
            data.append('organizer', formData.organizer);
            data.append('poster', poster);

            const res = await api.post('/events', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (res.data.success) {
                toast.success("Event created successfully!");
                navigate('/admin/my-events');
            }
        } catch (error) {
            console.error("Upload error:", error);
            toast.error(error.response?.data?.message || "Failed to create event");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Create New Event</h1>
                    <p className="text-slate-500 font-medium tracking-wide">Publish a new event to the campus portal</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 space-y-5">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Event Title</label>
                            <input
                                type="text"
                                required
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:border-sky-500 transition-all font-medium"
                                placeholder="e.g. Annual Cultural Fest 2026"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Date</label>
                                <input
                                    type="date"
                                    required
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:border-sky-500 transition-all font-medium"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Venue</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.venue}
                                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:border-sky-500 transition-all font-medium"
                                    placeholder="e.g. Auditorium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Description</label>
                            <textarea
                                required
                                rows="5"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:border-sky-500 transition-all font-medium resize-none"
                                placeholder="Write a short description about the event..."
                            />
                        </div>

                        {user?.role === 'super_admin' && (
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Organizer (Committee)</label>
                                <select
                                    required
                                    value={formData.organizer}
                                    onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:border-sky-500 transition-all font-medium appearance-none"
                                >
                                    <option value="">Select Committee</option>
                                    {committees.map(c => (
                                        <option key={c._id} value={c._id}>
                                            {c.name === 'Wafy Campus Students Union' ? 'Executive Committee' : c.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Sidebar / Image Upload */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 block">Event Poster</label>

                        <div
                            className={`relative aspect-[3/4] rounded-3xl overflow-hidden border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 ${preview ? 'border-sky-500/50' : 'border-slate-200'
                                }`}
                            onClick={() => document.getElementById('poster-upload').click()}
                        >
                            {preview ? (
                                <>
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                        <p className="text-white text-xs font-bold uppercase tracking-wider">Change Poster</p>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center px-4">
                                    <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-500 mx-auto mb-4">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                    </div>
                                    <p className="text-slate-500 text-sm font-bold">Click to upload poster</p>
                                    <p className="text-slate-400 text-[10px] mt-2 font-medium uppercase tracking-widest leading-loose">PNG, JPG or WEBP<br />Max 10MB</p>
                                </div>
                            )}
                        </div>
                        <input
                            id="poster-upload"
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-sky-500 hover:bg-sky-400 disabled:bg-sky-500/50 text-white font-black py-5 rounded-[1.5rem] transition-all active:scale-[0.98] shadow-xl shadow-sky-500/20 text-sm uppercase tracking-[0.2em]"
                    >
                        {isSubmitting ? (
                            <span className="flex items-center justify-center gap-3">
                                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                Uploading...
                            </span>
                        ) : 'Publish Event'}
                    </button>

                    <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest px-4 leading-relaxed">
                        By publishing, this event will be visible to all students on the main portal.
                    </p>
                </div>
            </form>
        </div>
    );
};

export default CreateEvent;

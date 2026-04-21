import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import ConfirmModal from '../../components/ui/ConfirmModal';

const CommitteeProfile = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState(user?.role === 'super_admin' ? 'team' : 'info');
    const [committee, setCommittee] = useState(null);
    const [committees, setCommittees] = useState([]); // All committees for super admin
    const [isSaving, setIsSaving] = useState(false);

    // Member form state
    const [memberForm, setMemberForm] = useState({
        name: '',
        role: '',
        tier: '3'
    });
    const [memberPhoto, setMemberPhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState(null);
    const [isAddingMember, setIsAddingMember] = useState(false);

    // Modal state
    const [confirmModal, setConfirmModal] = useState({
        isOpen: false,
        memberId: null,
        title: '',
        message: ''
    });

    const fetchCommittees = async () => {
        try {
            const res = await api.get('/committees');
            if (res.data.success) {
                setCommittees(res.data.data);
            }
        } catch (error) {
            console.error("Error fetching committees:", error);
        }
    };

    const fetchCommitteeData = async (targetId = null) => {
        let committeeId = targetId || user?.assignedCommittee;

        // If super admin and no targetId, they manage the main union by default
        if (user?.role === 'super_admin' && !committeeId) {
            committeeId = 'main-union';
        }

        if (!committeeId) {
            setLoading(false);
            return;
        }

        try {
            const res = await api.get(`/committees/${committeeId}`);
            if (res.data.success) {
                setCommittee(res.data.data);
            }
        } catch (error) {
            console.error("Error fetching committee:", error);
            toast.error("Failed to load committee data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            if (user.role === 'super_admin') {
                fetchCommittees();
            }
            fetchCommitteeData();
        }
    }, [user]);

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const res = await api.put(`/committees/${committee._id}`, {
                description: committee.description,
                motto: committee.motto
            });
            if (res.data.success) {
                toast.success("Profile updated successfully");
                setCommittee(res.data.data);
            }
        } catch (error) {
            toast.error("Failed to update profile");
        } finally {
            setIsSaving(false);
        }
    };

    const handleAddMember = async (e) => {
        e.preventDefault();
        if (!memberPhoto) return toast.error("Please upload a member photo");

        setIsAddingMember(true);
        try {
            const formData = new FormData();
            formData.append('name', memberForm.name);
            formData.append('role', memberForm.role);
            formData.append('tier', memberForm.tier);
            formData.append('photo', memberPhoto);

            const res = await api.post(`/committees/${committee._id}/members`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (res.data.success) {
                toast.success("Member added successfully");
                setMemberForm({ name: '', role: '', tier: '3' });
                setMemberPhoto(null);
                setPhotoPreview(null);
                fetchCommitteeData(committee._id); // Refresh list
            }
        } catch (error) {
            toast.error("Failed to add member");
        } finally {
            setIsAddingMember(false);
        }
    };

    const handleDeleteMember = async (member) => {
        setConfirmModal({
            isOpen: true,
            memberId: member._id,
            title: 'Remove Member?',
            message: `Are you sure you want to remove ${member.name} from the committee? This action cannot be undone.`
        });
    };

    const confirmDeleteMember = async () => {
        const { memberId } = confirmModal;
        setConfirmModal(prev => ({ ...prev, isOpen: false }));

        try {
            const res = await api.delete(`/committees/${committee._id}/members/${memberId}`);
            if (res.data.success) {
                toast.success("Member removed");
                fetchCommitteeData(committee._id);
            }
        } catch (error) {
            toast.error("Failed to remove member");
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-12 h-12 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!committee) {
        return (
            <div className="max-w-4xl mx-auto py-20 text-center">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Committee Not Found</h2>
                <p className="text-slate-500 mb-8">We couldn't retrieve your committee information. Please contact the administrator.</p>
                <button onClick={fetchCommitteeData} className="text-sky-500 font-bold hover:underline">Try Refreshing</button>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">
                        {committee?.name}
                    </h1>
                    <p className="text-slate-500 font-medium tracking-wide">Manage committee identity and team structure.</p>
                </div>

                {user?.role === 'super_admin' && (
                    <div className="flex flex-col gap-2 min-w-[280px]">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Switch Committee Control</label>
                        <select
                            value={committee?._id}
                            onChange={(e) => fetchCommitteeData(e.target.value)}
                            className="bg-white border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 font-bold focus:outline-none focus:border-sky-500 shadow-sm appearance-none cursor-pointer"
                        >
                            {committees.map(c => (
                                <option key={c._id} value={c._id}>{c.name}</option>
                            ))}
                        </select>
                    </div>
                )}
            </header>

            {/* Tabs */}
            {user?.role !== 'super_admin' && (
                <div className="flex gap-2 p-1 bg-slate-200/50 w-fit rounded-2xl mb-10">
                    <button
                        onClick={() => setActiveTab('info')}
                        className={`px-8 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'info'
                            ? 'bg-white text-sky-500 shadow-sm'
                            : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Committee Info
                    </button>
                    <button
                        onClick={() => setActiveTab('team')}
                        className={`px-8 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'team'
                            ? 'bg-white text-sky-500 shadow-sm'
                            : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        Team Management
                    </button>
                </div>
            )}

            <AnimatePresence mode="wait">
                {activeTab === 'info' && user?.role !== 'super_admin' ? (
                    <motion.div
                        key="info"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-white rounded-[2.5rem] border border-slate-100 p-8 md:p-12 shadow-sm"
                    >
                        <form onSubmit={handleProfileUpdate} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Committee Name</label>
                                    <input
                                        type="text"
                                        disabled
                                        value={committee?.name || ''}
                                        className="w-full bg-slate-100 border border-slate-200 rounded-2xl px-6 py-4 text-slate-400 font-bold cursor-not-allowed"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Motto / Slogan</label>
                                    <input
                                        type="text"
                                        value={committee?.motto || ''}
                                        onChange={(e) => setCommittee({ ...committee, motto: e.target.value })}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-700 font-medium focus:outline-none focus:border-sky-500/50 transition-all shadow-sm"
                                        placeholder="e.g. Faith in Knowledge"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-2">About Us / Description</label>
                                <textarea
                                    value={committee?.description || ''}
                                    onChange={(e) => setCommittee({ ...committee, description: e.target.value })}
                                    rows="10"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-[2rem] p-6 text-slate-700 font-medium focus:outline-none focus:border-sky-500/50 transition-all shadow-sm resize-none leading-relaxed"
                                    placeholder="Write a compelling description for your committee..."
                                />
                            </div>

                            <div className="flex justify-end pt-4">
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="bg-slate-900 border border-slate-800 text-white font-black px-12 py-5 rounded-2xl transition-all shadow-xl hover:bg-sky-500 hover:border-sky-500 hover:-translate-y-1 active:scale-95 disabled:opacity-50 uppercase tracking-[0.2em] text-xs"
                                >
                                    {isSaving ? "Saving..." : "Save Changes"}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="team"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-12"
                    >
                        {/* Current Team Section */}
                        <section className="bg-white rounded-[2.5rem] border border-slate-100 p-8 md:p-12 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                                <span className="w-1.5 h-6 bg-sky-500 rounded-full"></span>
                                Current Members
                            </h3>

                            {committee?.members?.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {committee.members.map((member) => (
                                        <div key={member._id} className="group relative bg-slate-50 rounded-3xl p-6 border border-slate-100 hover:border-sky-500/30 transition-all">
                                            <button
                                                onClick={() => handleDeleteMember(member)}
                                                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-red-50 text-red-500 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center hover:bg-red-500 hover:text-white z-10"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
                                            </button>

                                            <div className="aspect-square rounded-2xl overflow-hidden mb-4 border-2 border-white shadow-sm transition-transform group-hover:scale-105">
                                                <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover" />
                                            </div>

                                            <div className="text-center">
                                                <h4 className="font-bold text-slate-900 mb-1">{member.name}</h4>
                                                <p className="text-[10px] font-black text-sky-500 uppercase tracking-widest">{member.role}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-20 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No members added yet</p>
                                </div>
                            )}
                        </section>

                        {/* Add New Member Section */}
                        <section className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>

                            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3 relative z-10">
                                <span className="w-1.5 h-6 bg-sky-500 rounded-full"></span>
                                Add New Member
                            </h3>

                            <form onSubmit={handleAddMember} className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
                                {/* Photo Upload */}
                                <div className="lg:col-span-4">
                                    <div
                                        className={`aspect-square rounded-3xl border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden ${photoPreview ? 'border-sky-500/50 bg-white/5' : 'border-white/10 hover:border-white/20'
                                            }`}
                                        onClick={() => document.getElementById('member-photo').click()}
                                    >
                                        {photoPreview ? (
                                            <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="text-center px-4">
                                                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-sky-400 mx-auto mb-4">
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                                </div>
                                                <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Upload Photo</p>
                                            </div>
                                        )}
                                    </div>
                                    <input
                                        type="file"
                                        id="member-photo"
                                        hidden
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                setMemberPhoto(file);
                                                setPhotoPreview(URL.createObjectURL(file));
                                            }
                                        }}
                                    />
                                </div>

                                {/* Text Fields */}
                                <div className="lg:col-span-8 space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-2">Name</label>
                                            <input
                                                type="text"
                                                required
                                                value={memberForm.name}
                                                onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-sky-500/50 transition-all font-medium"
                                                placeholder="Enter full name"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-2">Role</label>
                                            <input
                                                type="text"
                                                required
                                                value={memberForm.role}
                                                onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })}
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-sky-500/50 transition-all font-medium"
                                                placeholder="e.g. Secretary"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-2">Tier Level</label>
                                        <select
                                            value={memberForm.tier}
                                            onChange={(e) => setMemberForm({ ...memberForm, tier: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-sky-500/50 transition-all font-medium appearance-none"
                                        >
                                            <option value="1" className="bg-slate-900">Tier 1 (High Priority)</option>
                                            <option value="2" className="bg-slate-900">Tier 2 (Mid-Level)</option>
                                            <option value="3" className="bg-slate-900">Tier 3 (Standard)</option>
                                        </select>
                                    </div>

                                    <div className="pt-4 flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={isAddingMember}
                                            className="bg-white text-slate-900 font-black px-10 py-5 rounded-2xl transition-all shadow-xl hover:bg-sky-500 hover:text-white active:scale-95 disabled:opacity-50 uppercase tracking-[0.2em] text-xs"
                                        >
                                            {isAddingMember ? "Adding..." : "Confirm & Add Member"}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </section>
                    </motion.div>
                )}
            </AnimatePresence>

            <ConfirmModal
                isOpen={confirmModal.isOpen}
                onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                onConfirm={confirmDeleteMember}
                title={confirmModal.title}
                message={confirmModal.message}
                confirmText="Remove Member"
                type="danger"
            />
        </div>
    );
};

export default CommitteeProfile;

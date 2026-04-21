import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import ConfirmModal from '../../components/ui/ConfirmModal';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [committees, setCommittees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        assignedCommittee: ''
    });

    const [confirmModal, setConfirmModal] = useState({
        isOpen: false,
        userId: null,
        username: ''
    });

    const fetchData = async () => {
        try {
            const [usersRes, committeesRes] = await Promise.all([
                api.get('/users'),
                api.get('/committees')
            ]);

            if (usersRes.data.success) setUsers(usersRes.data.data);
            if (committeesRes.data.success) setCommittees(committeesRes.data.data);
        } catch (error) {
            console.error("Error fetching data:", error);
            toast.error("Failed to load users or committees");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsAdding(true);
        try {
            const res = await api.post('/users', formData);
            if (res.data.success) {
                toast.success("User created successfully");
                setFormData({
                    username: '',
                    password: '',
                    assignedCommittee: ''
                });
                fetchData();
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to create user");
        } finally {
            setIsAdding(false);
        }
    };

    const handleDelete = (user) => {
        setConfirmModal({
            isOpen: true,
            userId: user._id,
            username: user.username
        });
    };

    const confirmDelete = async () => {
        const { userId } = confirmModal;
        setConfirmModal(prev => ({ ...prev, isOpen: false }));
        try {
            const res = await api.delete(`/users/${userId}`);
            if (res.data.success) {
                toast.success("User deleted");
                fetchData();
            }
        } catch (error) {
            toast.error("Failed to delete user");
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-12 h-12 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto space-y-10">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Manage Users</h1>
                    <p className="text-slate-500 font-medium tracking-wide">Create and manage administrative access for committees.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Create User Form */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-8">
                        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                            <span className="w-1.5 h-6 bg-sky-500 rounded-full"></span>
                            Add New Admin
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Username</label>
                                <input
                                    type="text"
                                    name="username"
                                    required
                                    value={formData.username}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-sky-500 transition-all font-medium"
                                    placeholder="e.g. finearts_admin"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-sky-500 transition-all font-medium"
                                    placeholder="••••••••"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Assigned Committee</label>
                                <select
                                    name="assignedCommittee"
                                    required
                                    value={formData.assignedCommittee}
                                    onChange={handleChange}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-sky-500 transition-all font-medium appearance-none"
                                >
                                    <option value="">Select Committee</option>
                                    {committees.map(c => (
                                        <option key={c._id} value={c._id}>{c.name}</option>
                                    ))}
                                </select>
                            </div>
                            <button
                                type="submit"
                                disabled={isAdding}
                                className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl transition-all hover:bg-sky-500 active:scale-95 disabled:opacity-50 uppercase tracking-widest text-xs mt-4 shadow-xl shadow-slate-900/10"
                            >
                                {isAdding ? "Creating..." : "Create User"}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Users List */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                        <div className="p-8 border-b border-slate-50">
                            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                                <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
                                System Users
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50/50">
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">User</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Role</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Assignment</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {users.map((u) => (
                                        <tr key={u._id} className="hover:bg-slate-50/30 transition-colors group">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center text-sky-600 font-bold">
                                                        {u.username[0].toUpperCase()}
                                                    </div>
                                                    <span className="font-bold text-slate-900">{u.username}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${u.role === 'super_admin' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'
                                                    }`}>
                                                    {u.role.replace('_', ' ')}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="text-sm text-slate-500 font-medium">
                                                    {u.assignedCommittee?.name || '---'}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button
                                                    onClick={() => handleDelete(u)}
                                                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <ConfirmModal
                isOpen={confirmModal.isOpen}
                onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                onConfirm={confirmDelete}
                title="Delete User?"
                message={`Are you sure you want to delete the user "${confirmModal.username}"? This will revoke their access to the system.`}
                confirmText="Delete User"
                type="danger"
            />
        </div>
    );
};

export default ManageUsers;

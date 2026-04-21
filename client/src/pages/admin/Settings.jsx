import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const Settings = () => {
    const [settings, setSettings] = useState(null);
    const [archives, setArchives] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showArchiveModal, setShowArchiveModal] = useState(false);

    // Archiving state
    const [nextYear, setNextYear] = useState('');
    const [confirmCode, setConfirmCode] = useState('');
    const [isArchiving, setIsArchiving] = useState(false);

    const fetchData = async () => {
        try {
            const [settingsRes, archivesRes] = await Promise.all([
                api.get('/settings'),
                api.get('/settings/archives')
            ]);
            setSettings(settingsRes.data.data);
            setArchives(archivesRes.data.data);
        } catch (error) {
            toast.error("Failed to load settings");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleStartNewYear = async (e) => {
        e.preventDefault();
        if (confirmCode !== 'ARCHIVE_DATA_CONFIRM') {
            return toast.error("Invalid confirmation code");
        }

        setIsArchiving(true);
        try {
            const res = await api.post('/settings/start-new-year', {
                nextYear,
                confirmCode
            });
            if (res.data.success) {
                toast.success(res.data.message);
                setShowArchiveModal(false);
                setNextYear('');
                setConfirmCode('');
                fetchData();
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Archival process failed");
        } finally {
            setIsArchiving(false);
        }
    };

    if (loading) return <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-sky-500/20 border-t-sky-500 rounded-full animate-spin"></div></div>;

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-20">
            <header>
                <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Site Settings</h1>
                <p className="text-slate-500 font-medium tracking-wide">Manage global configurations and academic year cycles.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Active Session Info */}
                <div className="lg:col-span-2 space-y-8">
                    <section className="bg-white rounded-[2.5rem] border border-slate-100 p-8 md:p-12 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-sky-50 rounded-full blur-3xl -mr-20 -mt-20"></div>

                        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                            <div>
                                <h3 className="text-xs font-black text-sky-500 uppercase tracking-widest mb-4">Current Session</h3>
                                <div className="text-6xl font-black text-slate-900 tracking-tighter mb-4">
                                    {settings?.currentAcademicYear}
                                </div>
                                <p className="text-slate-500 max-w-sm leading-relaxed">
                                    This is the active academic year. All visible committee members and events are associated with this period.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowArchiveModal(true)}
                                className="px-8 py-5 bg-red-50 text-red-600 font-bold rounded-2xl border border-red-100 transition-all hover:bg-red-500 hover:text-white hover:shadow-xl hover:shadow-red-500/20 active:scale-95"
                            >
                                Start New Academic Year
                            </button>
                        </div>
                    </section>

                    {/* Previous Years Archive */}
                    <section className="space-y-6">
                        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3 ml-4">
                            <span className="w-1.5 h-6 bg-slate-900 rounded-full"></span>
                            Academic Year Records
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {archives.length > 0 ? archives.map((archive) => (
                                <div key={archive._id} className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center justify-between group hover:border-sky-500 transition-all cursor-pointer shadow-sm shadow-slate-200/50">
                                    <div>
                                        <div className="text-lg font-bold text-slate-900">{archive.academicYear}</div>
                                        <div className="text-xs text-slate-500 font-medium tracking-wide">Archived on {new Date(archive.archivedAt).toLocaleDateString()}</div>
                                    </div>
                                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-sky-50 group-hover:text-sky-500 transition-all">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    </div>
                                </div>
                            )) : (
                                <div className="col-span-full py-12 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
                                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No records found</p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl sticky top-8">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 bg-sky-400 rounded-full"></span>
                            Platform Info
                        </h3>
                        <div className="space-y-6">
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">Status</div>
                                <div className="text-sky-400 font-bold">System Online</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-1">Last Archive</div>
                                <div className="font-bold">{archives[0]?.academicYear || 'None'}</div>
                            </div>
                            <p className="text-white/40 text-xs leading-relaxed italic">
                                Changing the academic year is a critical action. It handles data rotation and prepares the portal for the next student body intake.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Confidencial Archive Modal */}
            <AnimatePresence>
                {showArchiveModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => !isArchiving && setShowArchiveModal(false)}
                            className="absolute inset-0 bg-slate-900/90 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative bg-white w-full max-w-xl rounded-[3rem] p-10 md:p-14 shadow-2xl overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-amber-500 to-red-500"></div>

                            <div className="text-center mb-10">
                                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6">
                                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                </div>
                                <h2 className="text-3xl font-black text-slate-900 tracking-tighter mb-4">Critical Action Required</h2>
                                <p className="text-slate-500 font-medium">
                                    You are about to archive the <strong>{settings?.currentAcademicYear}</strong> session. This will clear the current committee lists and events.
                                </p>
                            </div>

                            <form onSubmit={handleStartNewYear} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Next Academic Year</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. 2026-2027"
                                        value={nextYear}
                                        onChange={(e) => setNextYear(e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 font-bold focus:outline-none focus:border-sky-500 transition-all"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-red-400 uppercase tracking-widest ml-2">CONFIRMATION CODE</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Type ARCHIVE_DATA_CONFIRM to proceed"
                                        value={confirmCode}
                                        onChange={(e) => setConfirmCode(e.target.value)}
                                        className="w-full bg-red-50 border border-red-100 rounded-2xl px-6 py-4 text-red-600 font-bold focus:outline-none focus:border-red-500 transition-all"
                                    />
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter text-center mt-2 px-6">
                                        This process is irreversible. Ensure all data for {settings?.currentAcademicYear} is finalize before proceeding.
                                    </p>
                                </div>

                                <div className="flex flex-col gap-4 pt-4">
                                    <button
                                        type="submit"
                                        disabled={isArchiving || confirmCode !== 'ARCHIVE_DATA_CONFIRM'}
                                        className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl transition-all hover:bg-red-600 disabled:opacity-30 disabled:hover:bg-slate-900 uppercase tracking-widest text-xs shadow-xl shadow-slate-900/10"
                                    >
                                        {isArchiving ? "Processing Archive..." : "Confirm & Launch New Year"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowArchiveModal(false)}
                                        className="w-full py-2 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-slate-600 transition-all"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Settings;

import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

// --- EmailJS Credentials ---
const SERVICE_ID = 'service_xz48y9f';
const TEMPLATE_ID = 'template_finy8p5';
const PUBLIC_KEY = 'Q9v33S5KgV33Rz_hx';

const IncompleteProfilePortal = () => {
    const [incompleteProfiles, setIncompleteProfiles] = useState([]);
    const [stats, setStats] = useState({ totalRevenue: 0, totalPaid: 0 });
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState({});
    const [view, setView] = useState('list'); // 'list' or 'preview'
    const [previewUser, setPreviewUser] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [profilesRes, statsRes] = await Promise.all([
                fetch(`${API_BASE_URL}/api/admin/incomplete-profiles-report`, { credentials: 'include' }),
                fetch(`${API_BASE_URL}/api/admin/stats`, { credentials: 'include' })
            ]);
            
            const profilesData = await profilesRes.json();
            const statsData = await statsRes.json();

            if (profilesData.success) {
                setIncompleteProfiles(profilesData.data);
                if (profilesData.data.length > 0) setPreviewUser(profilesData.data[0]);
            }
            if (statsData.success) {
                setStats(statsData.data);
            }
        } catch (error) {
            console.error('Failed to fetch portal data:', error);
        } finally {
            setLoading(false);
        }
    };

    const sendEmail = async (user, isTest = false) => {
        const loadingKey = isTest ? `test-${user.transactionId}` : user.transactionId;
        setSending(prev => ({ ...prev, [loadingKey]: true }));
        
        const completionLink = `${window.location.origin}/complete-registration-details?transaction_id=${user.transactionId}&email=${encodeURIComponent(user.email)}&paper_id=${user.paperId}`;
        const targetEmail = isTest ? 'tayesh32@gmail.com' : user.email;

        // Prepare template params
        const templateParams = {
            to_name: user.fullName + (isTest ? ' (Test)' : ''),
            to_email: targetEmail,
            paper_id: user.paperId,
            transaction_id: user.transactionId,
            missing_items: 'Phase 2: Detailed Profile Information',
            reply_to: 'hasnattayesh@gmail.com',
            // Custom message for the template
            custom_message: `Our records show that you have successfully paid for PECCII 2026 registration, but the 2nd phase (Detailed Profile) is still pending. This step is mandatory for finalizing your registration and receiving the official receipt. Please complete it here: ${completionLink}`
        };

        try {
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
            alert(`${isTest ? 'Test email' : 'Notification'} sent successfully to ${targetEmail}`);
        } catch (error) {
            console.error('EmailJS Error:', error);
            alert(`Failed to send ${isTest ? 'test email' : 'email'}. Check console.`);
        } finally {
            setSending(prev => ({ ...prev, [loadingKey]: false }));
        }
    };

    const EmailTemplate = ({ user, isMobile }) => {
        const completionLink = `https://peccii.pust.ac.bd/complete-registration-details?transaction_id=${user?.transactionId}&email=${encodeURIComponent(user?.email || '')}&paper_id=${user?.paperId}`;
        
        return (
            <div className={`bg-white border shadow-sm mx-auto overflow-hidden ${isMobile ? 'w-[375px]' : 'w-full max-w-2xl'}`} style={{ fontFamily: 'Arial, sans-serif' }}>
                <div className="bg-[#923330] p-6 text-white text-center">
                    <h1 className="text-xl font-bold">PECCII 2026</h1>
                    <p className="text-xs opacity-80 uppercase tracking-widest mt-1">Action Required: Complete Your Registration</p>
                </div>
                
                <div className="p-8 text-gray-700 leading-relaxed">
                    <p className="mb-4 font-bold">Dear {user?.fullName || 'Author'},</p>
                    
                    <p className="mb-4">
                        Thank you for registering for the <strong>PECCII 2026</strong> international conference.
                    </p>

                    <p className="mb-4">
                        We have confirmed your payment (Transaction ID: <span className="font-mono text-xs">{user?.transactionId || 'N/A'}</span>) for Paper ID: <strong>{user?.paperId || 'N/A'}</strong>. 
                        However, our records show that the <strong>2nd phase of your registration (Detailed Profile)</strong> is still pending.
                    </p>

                    <p className="mb-4">
                        To finalize your registration and generate your official receipt, please complete the required information by clicking the link below:
                    </p>

                    <div className="text-center my-8">
                        <a href={completionLink} target="_blank" className="bg-[#923330] text-white px-6 py-3 rounded-lg font-bold no-underline inline-block">
                            Complete Phase 2 Now
                        </a>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg border border-dashed border-gray-300 mb-6">
                        <p className="text-sm font-bold text-[#923330] mb-1">Why is this needed?</p>
                        <p className="text-xs italic text-gray-500">
                            Phase 2 collects your paper title, affiliation, presenter details, and presentation mode (Online/Offline) which are essential for the conference program.
                        </p>
                    </div>

                    <p className="mb-8">
                        If you have already completed this step recently, please disregard this email. For any assistance, feel free to reply to this email.
                    </p>

                    <p className="text-sm text-gray-500">
                        Best regards,<br />
                        <span className="font-bold text-gray-800">Sincerely, the Development Team</span><br />
                        PECCII 2026 Technical Team
                    </p>
                </div>

                <div className="bg-gray-100 p-4 text-center text-[10px] text-gray-400 uppercase tracking-tighter">
                    PECCII 2026 | International Conference | PUST, Bangladesh
                </div>
            </div>
        );
    };

    if (loading) return <div className="p-20 text-center">Scanning database for incomplete profiles...</div>;

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-mono">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-end mb-12 border-b border-[#923330]/30 pb-6">
                    <div>
                        <h1 className="text-3xl font-black text-[#923330] tracking-tighter uppercase">Phase 2 Cleanup Portal</h1>
                        <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest">Authorized Access // Profile Completion Mitigation Tool</p>
                    </div>
                    <div className="flex gap-4">
                        <button 
                            onClick={() => setView('list')}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${view === 'list' ? 'bg-[#923330] text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
                        >
                            INCOMPLETE LIST ({incompleteProfiles.length})
                        </button>
                        <button 
                            onClick={() => setView('preview')}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${view === 'preview' ? 'bg-[#923330] text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
                        >
                            TEMPLATE PREVIEW
                        </button>
                    </div>
                </div>

                {view === 'list' ? (
                    <div className="space-y-6">
                        {/* Revenue Bar */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-[#923330]/20 border border-[#923330]/30 p-6 rounded-2xl flex flex-col">
                                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Total Revenue (Paid)</span>
                                <span className="text-3xl font-black text-[#923330] mt-1">
                                    {stats.totalRevenue?.toLocaleString()} <span className="text-sm font-normal text-gray-400">BDT</span>
                                </span>
                            </div>
                            <div className="bg-gray-800/50 border border-gray-700 p-6 rounded-2xl flex flex-col">
                                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Total Paid Authors</span>
                                <span className="text-3xl font-black text-white mt-1">{stats.totalPaid}</span>
                            </div>
                            <div className="bg-amber-900/10 border border-amber-900/30 p-6 rounded-2xl flex flex-col">
                                <span className="text-[10px] text-amber-500 uppercase tracking-widest font-bold">Pending Phase 2</span>
                                <span className="text-3xl font-black text-amber-500 mt-1">{incompleteProfiles.length}</span>
                            </div>
                        </div>

                        <div className="bg-gray-800/50 rounded-2xl border border-gray-700 overflow-hidden">
                            <table className="w-full text-left text-sm">
                            <thead className="bg-gray-800 text-gray-400 uppercase text-[10px] tracking-widest">
                                <tr>
                                    <th className="px-6 py-4">Author</th>
                                    <th className="px-6 py-4">Paper ID</th>
                                    <th className="px-6 py-4">Transaction Details</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {incompleteProfiles.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-20 text-center text-gray-500 italic">No incomplete profiles detected. All paid authors have finished Phase 2.</td>
                                    </tr>
                                ) : (
                                    incompleteProfiles.map((user) => (
                                        <tr key={user.transactionId} className="hover:bg-gray-700/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-white">{user.fullName}</div>
                                                <div className="text-xs text-gray-500">{user.email}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 bg-gray-900 rounded text-cyan-400 text-xs font-bold">{user.paperId}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-xs font-mono text-emerald-500">{user.transactionId}</div>
                                                <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-tighter">Paid: {user.amount} {user.currency}</div>
                                            </td>
                                            <td className="px-6 py-4 text-right flex gap-2 justify-end">
                                                <button 
                                                    onClick={() => sendEmail(user, true)}
                                                    disabled={sending[`test-${user.transactionId}`]}
                                                    className="px-3 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-[10px] font-bold rounded-lg transition-all"
                                                >
                                                    {sending[`test-${user.transactionId}`] ? 'TESTING...' : 'TEST'}
                                                </button>
                                                <button 
                                                    onClick={() => sendEmail(user)}
                                                    disabled={sending[user.transactionId]}
                                                    className="px-4 py-2 bg-[#923330] hover:bg-[#b53f3a] disabled:opacity-50 text-white text-xs font-black rounded-lg transition-all shadow-lg shadow-[#923330]/20"
                                                >
                                                    {sending[user.transactionId] ? 'SENDING...' : 'NOTIFY AUTHOR'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Desktop Preview</h3>
                            <EmailTemplate user={previewUser} isMobile={false} />
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">Mobile Preview</h3>
                            <div className="flex justify-center">
                                <EmailTemplate user={previewUser} isMobile={true} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default IncompleteProfilePortal;

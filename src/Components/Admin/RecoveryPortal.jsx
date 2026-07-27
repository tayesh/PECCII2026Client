import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

// --- EmailJS Credentials ---
const SERVICE_ID = 'service_xz48y9f';
const TEMPLATE_ID = 'template_ha22rzd';
const PUBLIC_KEY = 'Q9v33S5KgV33Rz_hx';

const RecoveryPortal = () => {
    const [missingFiles, setMissingFiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState({});
    const [uploading, setUploading] = useState({});
    const [view, setView] = useState('list'); // 'list' or 'preview'
    const [previewUser, setPreviewUser] = useState(null);
    
    const fileInputRef = useRef({});

    useEffect(() => {
        fetchMissingFiles();
    }, []);

    const fetchMissingFiles = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/admin/missing-files-report`, {
                headers: { 'Accept': 'application/json' },
                credentials: 'include'
            });
            const result = await response.json();
            if (result.success) {
                setMissingFiles(result.data);
                if (result.data.length > 0) setPreviewUser(result.data[0]);
            }
        } catch (error) {
            console.error('Failed to fetch missing files:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (userId, fileType, file) => {
        if (!file) return;
        
        const uploadKey = `${userId}-${fileType}`;
        setUploading(prev => ({ ...prev, [uploadKey]: true }));

        const formData = new FormData();
        formData.append('registrationId', userId);
        formData.append('fileType', fileType);
        formData.append(fileType === 'ieee' ? 'ieeeProof' : 'studentProof', file);

        try {
            const response = await fetch(`${API_BASE_URL}/api/admin/recover-file`, {
                method: 'POST',
                body: formData,
                credentials: 'include'
            });
            const result = await response.json();
            if (result.success) {
                alert('File uploaded and database updated successfully!');
                fetchMissingFiles(); // Refresh the list
            } else {
                alert(`Upload failed: ${result.message}`);
            }
        } catch (error) {
            console.error('Upload Error:', error);
            alert('Failed to upload file. Check console.');
        } finally {
            setUploading(prev => ({ ...prev, [uploadKey]: false }));
        }
    };

    const handleViewTemplate = (user) => {
        setPreviewUser(user);
        setView('preview');
    };

    const sendTestEmail = async () => {
        const testEmail = 'siam.210112@s.pust.ac.bd';
        setSending(prev => ({ ...prev, test: true }));

        const templateParams = {
            to_name: 'Tayesh Hasnat (Test)',
            to_email: testEmail,
            paper_id: '9999-TEST',
            missing_items: 'IEEE Membership Proof and Studentship Proof',
            reply_to: 'hasnattayesh@gmail.com',
        };

        try {
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
            alert(`Test email sent successfully to ${testEmail}`);
        } catch (error) {
            console.error('EmailJS Test Error:', error);
            alert('Failed to send test email. Check console.');
        } finally {
            setSending(prev => ({ ...prev, test: false }));
        }
    };

    const sendEmail = async (user) => {
        setSending(prev => ({ ...prev, [user.id]: true }));
        
        // Prepare template params
        const templateParams = {
            to_name: user.fullName,
            to_email: user.email,
            paper_id: user.paperId,
            missing_items: [
                user.missingIeee ? 'IEEE Membership Proof' : null,
                user.missingStudent ? 'Studentship Proof' : null
            ].filter(Boolean).join(' and '),
            reply_to: 'your-email@example.com', // Replace with your actual email if needed
        };

        try {
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
            alert(`Email sent successfully to ${user.fullName}`);
        } catch (error) {
            console.error('EmailJS Error:', error);
            alert('Failed to send email. Check console.');
        } finally {
            setSending(prev => ({ ...prev, [user.id]: false }));
        }
    };

    const EmailTemplate = ({ user, isMobile }) => (
        <div className={`bg-white border shadow-sm mx-auto overflow-hidden ${isMobile ? 'w-[375px]' : 'w-full max-w-2xl'}`} style={{ fontFamily: 'Arial, sans-serif' }}>
            <div className="bg-[#923330] p-6 text-white text-center">
                <h1 className="text-xl font-bold">PECCII 2026</h1>
                <p className="text-xs opacity-80 uppercase tracking-widest mt-1">Important Update regarding your registration</p>
            </div>
            
            <div className="p-8 text-gray-700 leading-relaxed">
                <p className="mb-4 font-bold">Dear {user?.fullName || 'Author'},</p>
                
                <p className="mb-4">
                    I am writing to you as the lead developer for the <strong>PECCII 2026</strong> conference website.
                </p>

                <p className="mb-4">
                    During a recent server migration and security synchronization, we encountered a technical error that unfortunately resulted in the loss of some uploaded documents. 
                    We have identified that your <strong>{user?.missingIeee ? 'IEEE Membership Proof' : ''}{user?.missingIeee && user?.missingStudent ? ' and ' : ''}{user?.missingStudent ? 'Studentship Proof' : ''}</strong> (associated with Paper ID: {user?.paperId || 'N/A'}) was affected.
                </p>

                <p className="mb-4">
                    I sincerely apologize for this inconvenience. To ensure your registration remains fully valid and eligible for publication, 
                    <strong> could you please reply to this email with the requested document(s) attached?</strong>
                </p>

                <div className="bg-gray-50 p-4 rounded-lg border border-dashed border-gray-300 mb-6">
                    <p className="text-sm font-bold text-[#923330] mb-1">Required Action:</p>
                    <p className="text-sm">Please attach: {user?.missingIeee ? 'IEEE Proof' : ''}{user?.missingIeee && user?.missingStudent ? ' / ' : ''}{user?.missingStudent ? 'Student Proof' : ''}</p>
                </div>

                <p className="mb-8">
                    Thank you for your patience and for being part of PECCII 2026. If you have any questions, feel free to reach out to me directly by replying to this email. 
                    You can also verify our team's identity on the <a href="https://peccii.pust.ac.bd/#dev-team" className="text-[#923330] underline font-bold" target="_blank">Official Conference Website</a>.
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

    if (loading) return <div className="p-20 text-center">Scanning database for missing files...</div>;

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-8 font-mono">
            <div className="max-w-6xl mx-auto">
                {/* Secret Header */}
                <div className="flex justify-between items-end mb-12 border-b border-red-900/30 pb-6">
                    <div>
                        <h1 className="text-3xl font-black text-red-500 tracking-tighter">SECRET RECOVERY ZONE</h1>
                        <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest">Authorized Developer Access Only // Data Loss Mitigation Tool</p>
                    </div>
                    <div className="flex gap-4">
                        <button 
                            onClick={() => setView('list')}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${view === 'list' ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
                        >
                            TARGET LIST ({missingFiles.length})
                        </button>
                        <button 
                            onClick={() => setView('preview')}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${view === 'preview' ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
                        >
                            PREVIEW: {previewUser?.fullName?.split(' ')[0] || 'TEMPLATE'}
                        </button>
                        <button 
                            onClick={sendTestEmail}
                            disabled={sending.test}
                            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-all shadow-lg shadow-cyan-900/20"
                        >
                            {sending.test ? 'SENDING TEST...' : 'SEND TEST EMAIL'}
                        </button>
                    </div>
                </div>

                {view === 'list' ? (
                    <div className="bg-gray-800/50 rounded-2xl border border-gray-700 overflow-hidden">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-800 text-gray-400 uppercase text-[10px] tracking-widest">
                                <tr>
                                    <th className="px-6 py-4">Author Details</th>
                                    <th className="px-6 py-4">Paper ID</th>
                                    <th className="px-6 py-4">Missing Payload / Manual Upload</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {missingFiles.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-20 text-center text-gray-500 italic">No missing files detected. The disk matches the database perfectly.</td>
                                    </tr>
                                ) : (
                                    missingFiles.map((user) => (
                                        <tr key={user.id} className="hover:bg-gray-700/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-white">{user.fullName}</div>
                                                <div className="text-xs text-gray-500">{user.email}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 bg-gray-900 rounded text-cyan-400 text-xs font-bold">{user.paperId}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-3">
                                                    {user.missingIeee && (
                                                        <div className="flex items-center gap-2">
                                                            <span className="px-2 py-0.5 bg-red-900/30 text-red-400 rounded text-[10px] font-bold border border-red-900/50 min-w-[90px] text-center">IEEE PROOF</span>
                                                            <input 
                                                                type="file" 
                                                                className="hidden" 
                                                                ref={el => fileInputRef.current[`${user.id}-ieee`] = el}
                                                                onChange={(e) => handleFileUpload(user.id, 'ieee', e.target.files[0])}
                                                            />
                                                            <button 
                                                                onClick={() => fileInputRef.current[`${user.id}-ieee`].click()}
                                                                disabled={uploading[`${user.id}-ieee`]}
                                                                className="px-2 py-1 bg-gray-700 hover:bg-gray-600 text-[10px] text-gray-300 rounded border border-gray-600 transition-all"
                                                            >
                                                                {uploading[`${user.id}-ieee`] ? 'UPLOADING...' : 'UPLOAD'}
                                                            </button>
                                                        </div>
                                                    )}
                                                    {user.missingStudent && (
                                                        <div className="flex items-center gap-2">
                                                            <span className="px-2 py-0.5 bg-amber-900/30 text-amber-400 rounded text-[10px] font-bold border border-amber-900/50 min-w-[90px] text-center">STUDENT PROOF</span>
                                                            <input 
                                                                type="file" 
                                                                className="hidden" 
                                                                ref={el => fileInputRef.current[`${user.id}-student`] = el}
                                                                onChange={(e) => handleFileUpload(user.id, 'student', e.target.files[0])}
                                                            />
                                                            <button 
                                                                onClick={() => fileInputRef.current[`${user.id}-student`].click()}
                                                                disabled={uploading[`${user.id}-student`]}
                                                                className="px-2 py-1 bg-gray-700 hover:bg-gray-600 text-[10px] text-gray-300 rounded border border-gray-600 transition-all"
                                                            >
                                                                {uploading[`${user.id}-student`] ? 'UPLOADING...' : 'UPLOAD'}
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right flex gap-2 justify-end">
                                                <button 
                                                    onClick={() => handleViewTemplate(user)}
                                                    className="px-3 py-2 bg-gray-700 hover:bg-gray-600 text-gray-200 text-xs font-bold rounded-lg transition-all"
                                                >
                                                    VIEW
                                                </button>
                                                <button 
                                                    onClick={() => sendEmail(user)}
                                                    disabled={sending[user.id]}
                                                    className="px-4 py-2 bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-xs font-black rounded-lg transition-all shadow-lg shadow-red-900/20"
                                                >
                                                    {sending[user.id] ? 'SENDING...' : 'RE-SEND EMAIL'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Desktop View */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                Desktop View
                            </h3>
                            <EmailTemplate user={previewUser} isMobile={false} />
                        </div>

                        {/* Mobile View */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                                Mobile View
                            </h3>
                            <div className="flex justify-center">
                                <EmailTemplate user={previewUser} isMobile={true} />
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <div className="fixed bottom-4 right-4 text-[8px] text-gray-700 uppercase tracking-widest">
                Confidential Interface // PECCII 2026 Admin Shard
            </div>
        </div>
    );
};

export default RecoveryPortal;

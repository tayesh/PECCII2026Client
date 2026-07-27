import React, { useEffect, useState, useCallback } from 'react';
import { Eye, Download, X, Search, RefreshCcw, User, Mail, Phone, MapPin, CreditCard, FileText, Calendar, Hash, ShieldCheck, ShieldAlert, Presentation, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

const RegistrationData = () => {
    const navigate = useNavigate();
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchFilter, setSearchFilter] = useState('all');
    const [isSearching, setIsSearching] = useState(false);
    
    // Modal State
    const [selectedReg, setSelectedReg] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const fetchRegistrations = useCallback(async (query = '', filter = 'all') => {
        setLoading(true);
        try {
            let fetchUrl = `${API_BASE_URL}/api/registrations`;
            if (query) {
                fetchUrl = `${API_BASE_URL}/api/registrations/search?q=${encodeURIComponent(query)}&filter=${filter}`;
                setIsSearching(true);
            } else {
                setIsSearching(false);
            }

            const response = await fetch(fetchUrl, {
                credentials: 'include'
            });

            if (response.status === 401 || response.status === 403) {
                navigate('/admin/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Failed to fetch data');
            }
            const data = await response.json();
            setRegistrations(data);
        } catch (err) {
            console.error('Fetch error:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        fetchRegistrations();
    }, [fetchRegistrations]);

    // Debounced search effect
    useEffect(() => {
        if (!searchQuery && !isSearching) return;

        const delayDebounceFn = setTimeout(() => {
            fetchRegistrations(searchQuery, searchFilter);
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery, searchFilter, fetchRegistrations]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchRegistrations(searchQuery, searchFilter);
    };

    const handleClearSearch = () => {
        setSearchQuery('');
        setSearchFilter('all');
        fetchRegistrations('', 'all');
    };

    const openDetails = (reg) => {
        setSelectedReg(reg);
        setShowModal(true);
    };

    const openCertificate = (reg) => {
        const url = `/certificate?name=${encodeURIComponent(reg.fullName)}&affiliation=${encodeURIComponent(reg.affiliation || 'N/A')}&paperId=${encodeURIComponent(reg.paperId)}`;
        window.open(url, '_blank');
    };

    const [isDownloading, setIsDownloading] = useState(false);

    const downloadFullCSV = async () => {
        setIsDownloading(true);
        try {
            // Fetch ALL registrations directly from the API, bypassing current search filters
            const response = await fetch(`${API_BASE_URL}/api/registrations`, {
                credentials: 'include'
            });

            if (!response.ok) throw new Error('Failed to fetch full data');
            const allRegistrations = await response.json();

            if (!allRegistrations.length) {
                alert("No registrations found to download.");
                return;
            }
        
            // Helper to clean inconsistent paper ID inputs
            const cleanPaperIds = (input) => {
                if (!input) return "";
                return input
                    .toString()
                    .replace(/PECCII2026-/gi, '')
                    .replace(/PID/gi, '')
                    .replace(/ID[:\s]*/gi, '')
                    .replace(/\s+and\s+/gi, ',')
                    .replace(/[;&]/g, ',')
                    .split(',')
                    .map(id => id.trim())
                    .filter(id => id.length > 0)
                    .join(", ");
            };

            const headers = [
                "Full Name", "Email", "Mobile", "Paper ID", "Paper Title", 
                "Category", "Amount", "Currency", "Transaction ID", 
                "Payment Status", "Profile Complete", "Affiliation", 
                "Country", "City", "State", "Zip", "Address",
                "Presentation Mode", "Presenter Name", "Presenter Email", 
                "Presenter Mobile", "Additional Papers", "Confirmed At"
            ];

            const escapeCSV = (val) => {
                if (val === undefined || val === null) return '""';
                // 1. Convert to string and handle multiline/extra spaces
                const cleanStr = String(val)
                    .replace(/[\r\n]+/g, ' ') // Replace newlines with a space
                    .replace(/\s\s+/g, ' ')   // Replace multiple spaces with a single space
                    .trim();
                
                // 2. Escape double quotes for CSV compliance
                const escaped = cleanStr.replace(/"/g, '""');
                return `"${escaped}"`;
            };

            const csvRows = [
                headers.join(","),
                ...allRegistrations.map(reg => [
                    escapeCSV(reg.fullName),
                    escapeCSV(reg.email),
                    escapeCSV(reg.mobile),
                    escapeCSV(cleanPaperIds(reg.paperId)),
                    escapeCSV(reg.paperTitle),
                    escapeCSV(reg.category),
                    escapeCSV(reg.amount),
                    escapeCSV(reg.currency),
                    escapeCSV(reg.transactionId),
                    escapeCSV(reg.paymentStatus),
                    escapeCSV(reg.profileComplete ? "Yes" : "No"),
                    escapeCSV(reg.affiliation),
                    escapeCSV(reg.country),
                    escapeCSV(reg.city),
                    escapeCSV(reg.state),
                    escapeCSV(reg.zip),
                    escapeCSV(reg.address),
                    escapeCSV(reg.presentationMode),
                    escapeCSV(reg.presenterName),
                    escapeCSV(reg.presenterEmail),
                    escapeCSV(reg.presenterMobile),
                    escapeCSV(reg.additionalPapers),
                    escapeCSV(reg.confirmedAt ? new Date(reg.confirmedAt).toLocaleString() : "")
                ].join(","))
            ];
            
            const csvContent = "\uFEFF" + csvRows.join("\n"); // Add BOM for Excel UTF-8 support
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement("a");
            const url = URL.createObjectURL(blob);
            
            link.setAttribute("href", url);
            link.setAttribute("download", `registrations_full_${new Date().toISOString().split('T')[0]}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (err) {
            console.error('Download error:', err);
            alert("Failed to download CSV. Please try again.");
        } finally {
            setIsDownloading(false);
        }
    };

    const getDocUrl = (docPath) => {
        if (!docPath) return null;
        const filename = docPath.split(/[\\/]/).pop();
        return `${API_BASE_URL}/api/uploads/${filename}`;
    };

    const hasAnyDocs = !!(selectedReg?.ieeeProof || selectedReg?.studentProof || selectedReg?.presentationSlide || selectedReg?.document);

    return (
        <div className="container mx-auto px-4 py-8 relative min-h-screen">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row justify-between items-center mb-8 gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-center lg:text-left">
                    <h1 className="text-3xl font-bold text-[#923330]">Registrations</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage and verify conference attendees</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <select 
                            value={searchFilter}
                            onChange={(e) => setSearchFilter(e.target.value)}
                            className="bg-gray-50 border border-gray-200 text-gray-700 text-xs font-bold rounded-xl px-3 py-3 outline-none focus:ring-2 focus:ring-[#923330]/20 transition-all appearance-none cursor-pointer"
                        >
                            <option value="all">All Fields</option>
                            <option value="paperId">Paper ID</option>
                            <option value="fullName">Author Name</option>
                            <option value="email">Email</option>
                            <option value="transactionId">Transaction ID</option>
                        </select>
                        <form onSubmit={handleSearch} className="relative flex-grow sm:w-80 group">
                            <input
                                type="text"
                                placeholder={`Search ${searchFilter === 'all' ? 'Registrations' : searchFilter === 'paperId' ? 'Paper ID' : searchFilter === 'fullName' ? 'Name' : searchFilter === 'email' ? 'Email' : 'Transaction'}...`}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-11 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#923330]/20 focus:border-[#923330] outline-none transition-all text-sm"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#923330] transition-colors" size={18} />
                        </form>
                    </div>

                    <div className="flex items-center gap-3">
                        <button 
                            onClick={downloadFullCSV}
                            title="Download All Data as CSV"
                            className="p-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 border border-emerald-200 transition-colors flex items-center gap-2 text-xs font-bold"
                        >
                            <Download size={18} /> <span className="hidden sm:inline">CSV</span>
                        </button>
                        <button 
                            onClick={() => fetchRegistrations(searchQuery)}
                            className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-100 border border-gray-200 transition-colors"
                        >
                            <RefreshCcw size={18} className={loading ? 'animate-spin' : ''} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Table Section */}
            <div className="bg-white overflow-hidden shadow-2xl rounded-2xl border border-gray-100">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-[#923330] text-white text-left">
                            <tr>
                                <th className="py-5 px-6 font-semibold uppercase text-[10px] tracking-wider">#</th>
                                <th className="py-5 px-6 font-semibold uppercase text-[10px] tracking-wider">Attendee</th>
                                <th className="py-5 px-6 font-semibold uppercase text-[10px] tracking-wider text-center">Paper ID</th>
                                <th className="py-5 px-6 font-semibold uppercase text-[10px] tracking-wider text-center">Profile</th>
                                <th className="py-5 px-6 font-semibold uppercase text-[10px] tracking-wider text-center">Status</th>
                                <th className="py-5 px-6 font-semibold uppercase text-[10px] tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700 divide-y divide-gray-100">
                            {registrations.map((reg, index) => (
                                <tr key={reg._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="py-4 px-6 text-sm text-gray-400">{index + 1}</td>
                                    <td className="py-4 px-6">
                                        <div className="font-bold text-gray-800">{reg.fullName}</div>
                                        <div className="text-[11px] text-gray-500 lowercase">{reg.email}</div>
                                    </td>
                                    <td className="py-4 px-6 text-center font-mono font-bold text-[#923330]">{reg.paperId}</td>
                                    <td className="py-4 px-6 text-center">
                                        {reg.profileComplete ? (
                                            <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-[10px] font-bold uppercase">Complete</span>
                                        ) : (
                                            <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded text-[10px] font-bold uppercase">Pending</span>
                                        )}
                                    </td>
                                    <td className="py-4 px-6 text-center">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${reg.paymentStatus === 'paid' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'}`}>
                                            {reg.paymentStatus}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-right space-y-2">
                                        <button onClick={() => openDetails(reg)} className="text-[#923330] hover:underline font-bold text-[11px] flex items-center gap-1 justify-end ml-auto">
                                            <Eye size={14} /> Details
                                        </button>
                                        <button 
                                            onClick={() => openCertificate(reg)} 
                                            className="text-emerald-600 hover:underline font-bold text-[11px] flex items-center gap-1 justify-end ml-auto"
                                        >
                                            <Award size={14} /> Certificate
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* DETAILS MODAL */}
            {showModal && selectedReg && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                    <div className={`bg-white w-full rounded-3xl shadow-2xl flex flex-col lg:flex-row overflow-hidden border border-white/20 transition-all duration-300 ${hasAnyDocs ? 'max-w-[95%] h-[90vh]' : 'max-w-3xl h-auto max-h-[90vh]'}`}>
                        
                        {/* Info Panel */}
                        <div className={`${hasAnyDocs ? 'lg:w-[400px]' : 'w-full'} bg-gray-50 border-r border-gray-100 flex flex-col h-full overflow-y-auto`}>
                            <div className="p-6 bg-[#923330] text-white flex justify-between items-center sticky top-0 z-10">
                                <h3 className="text-xl font-bold flex items-center gap-2"><User size={20} /> Author Details</h3>
                                <div className="flex items-center gap-2">
                                    <button 
                                        onClick={() => openCertificate(selectedReg)}
                                        title="View Certificate"
                                        className="p-2 hover:bg-white/10 rounded-full text-emerald-400"
                                    >
                                        <Award size={24} />
                                    </button>
                                    <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white/10 rounded-full"><X size={24} /></button>
                                </div>
                            </div>

                            <div className="p-6 space-y-6">
                                <section>
                                    <h4 className="text-[10px] uppercase font-bold text-gray-400 mb-3 border-b pb-1">Basic Info</h4>
                                    <p className="text-sm font-bold text-gray-800">{selectedReg.fullName}</p>
                                    <p className="text-xs text-gray-500 font-medium">{selectedReg.email}</p>
                                    <p className="text-xs text-gray-500 font-medium">{selectedReg.mobile || 'No Mobile Provided'}</p>
                                </section>

                                <section>
                                    <h4 className="text-[10px] uppercase font-bold text-gray-400 mb-3 border-b pb-1">Payment & Status</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-[10px] text-gray-400">Transaction ID</p>
                                            <p className="text-xs font-mono font-bold text-emerald-600">{selectedReg.transactionId}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-400">Amount Paid</p>
                                            <p className="text-xs font-bold text-gray-800">{selectedReg.amount} {selectedReg.currency}</p>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-widest font-bold">
                                        Status: <span className={selectedReg.paymentStatus === 'paid' ? 'text-blue-600' : 'text-red-600'}>{selectedReg.paymentStatus}</span>
                                    </p>
                                </section>

                                <section>
                                    <h4 className="text-[10px] uppercase font-bold text-gray-400 mb-3 border-b pb-1">Academic & Paper</h4>
                                    <p className="text-xs font-bold text-[#923330]">PID: {selectedReg.paperId}</p>
                                    <p className="text-sm font-bold text-gray-800 mt-1">{selectedReg.paperTitle || 'Title Not Provided'}</p>
                                    <p className="text-xs text-gray-600 italic mt-1">{selectedReg.affiliation || 'Affiliation Not Provided'}</p>
                                    <div className="mt-2 space-y-1">
                                        <p className="text-[10px] text-gray-500">Category: <span className="font-bold">{selectedReg.category}</span></p>
                                        <p className="text-[10px] text-gray-500">Additional Papers: <span className="font-bold">{selectedReg.additionalPapers || 0}</span></p>
                                        <p className="text-[10px] text-gray-500">Presentation: <span className="font-bold text-blue-600">{selectedReg.presentationMode || 'N/A'}</span></p>
                                    </div>
                                </section>

                                <section>
                                    <h4 className="text-[10px] uppercase font-bold text-gray-400 mb-3 border-b pb-1">Presenter Info</h4>
                                    <p className="text-sm font-bold text-blue-600">{selectedReg.presenterName || 'N/A'}</p>
                                    <p className="text-xs text-gray-500">{selectedReg.presenterEmail}</p>
                                    <p className="text-xs text-gray-500">{selectedReg.presenterMobile}</p>
                                </section>

                                <section>
                                    <h4 className="text-[10px] uppercase font-bold text-gray-400 mb-3 border-b pb-1">Address</h4>
                                    <p className="text-xs text-gray-600 leading-relaxed">
                                        {selectedReg.address}<br />
                                        {selectedReg.city}, {selectedReg.state} {selectedReg.zip}<br />
                                        {selectedReg.country}
                                    </p>
                                </section>
                            </div>
                        </div>

                        {/* Document Viewer Panel */}
                        {hasAnyDocs && (
                            <div className="flex-grow bg-gray-100 flex flex-col overflow-y-auto custom-scrollbar">
                                {[
                                    { label: 'IEEE Membership Proof', path: selectedReg.ieeeProof || selectedReg.document, icon: ShieldCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
                                    { label: 'Studentship Proof', path: selectedReg.studentProof, icon: User, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                                    { label: 'Presentation Slides', path: selectedReg.presentationSlide, icon: Presentation, color: 'text-[#923330]', bg: 'bg-red-50' }
                                ].filter(doc => doc.path).map((doc, i) => (
                                    <div key={i} className="flex flex-col h-[600px] border-b-4 border-gray-200">
                                        <div className="p-4 bg-white flex justify-between items-center sticky top-0 z-10 shadow-sm">
                                            <div className="flex items-center gap-3">
                                                <div className={`p-2 ${doc.bg} ${doc.color} rounded-lg`}><doc.icon size={20} /></div>
                                                <h4 className="font-bold text-gray-800">{doc.label}</h4>
                                            </div>
                                            <a href={getDocUrl(doc.path)} download target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white text-xs font-bold rounded-lg hover:bg-black transition-all">
                                                <Download size={14} /> Download
                                            </a>
                                        </div>
                                        <div className="flex-grow relative bg-white">
                                            <iframe src={getDocUrl(doc.path)} className="w-full h-full border-none" title={doc.label} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default RegistrationData;

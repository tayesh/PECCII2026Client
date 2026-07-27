
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { generateReceipt } from '../../utils/generateReceipt';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

const CompleteProfile = () => {
    const primaryColor = '#923330';
    const location = useLocation();
    const [step, setStep] = useState(1); // 1: Verify, 2: Form, 3: Success

    // Support both location.state and query parameters
    const getInitialVerification = () => {
        if (location.state) {
            return {
                transactionId: location.state.transactionId || '',
                email: location.state.email || '',
                paperId: location.state.paperId || ''
            };
        }
        
        const params = new URLSearchParams(location.search);
        return {
            transactionId: params.get('transaction_id') || '',
            email: params.get('email') || '',
            paperId: params.get('paper_id') || ''
        };
    };

    const [verification, setVerification] = useState(getInitialVerification());
    const [regData, setRegData] = useState(null);
    const [isAlreadyComplete, setIsAlreadyComplete] = useState(false);
    const [downloading, setDownloading] = useState(false);

    useEffect(() => {
        if (location.state) {
            console.log('[CompleteProfile] Pre-filling from state:', location.state);
        }
    }, [location]);

    const [formData, setFormData] = useState({
        paperTitle: '',
        affiliation: '',
        mobile: '',
        address: '',
        city: '',
        state: '',
        country: '',
        zip: '',
        presentationMode: 'Offline',
        presenterName: '',
        presenterEmail: '',
        presenterMobile: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const triggerDownload = async (data) => {
        setDownloading(true);
        try {
            await generateReceipt(data);
        } catch (err) {
            console.error('Download failed:', err);
        } finally {
            setDownloading(false);
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const verifyUrl = `${API_BASE_URL}/api/payment/receipt-data/${verification.transactionId}?email=${encodeURIComponent(verification.email)}`;
            const res = await fetch(verifyUrl);
            const result = await res.json();

            if (result.success) {
                setRegData(result.data);
                
                // Support comma-separated paper IDs (e.g., "352, 364")
                const registeredPaperIds = (result.data.paperId || '').split(',').map(id => id.trim());
                const inputPaperId = (verification.paperId || '').trim();

                if (inputPaperId && !registeredPaperIds.includes(inputPaperId)) {
                    setError('Paper ID does not match this transaction.');
                    setLoading(false);
                    return;
                }
                
                if (result.data.profileComplete) {
                    setIsAlreadyComplete(true);
                    setStep(3);
                    triggerDownload(result.data);
                } else {
                    setStep(2);
                }
            } else {
                setError(result.message || 'Verification failed. Please check your Transaction ID and Email.');
            }
        } catch (err) {
            setError('An error occurred during verification.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const data = new FormData();
        data.append('transactionId', verification.transactionId);
        data.append('email', verification.email);
        data.append('paperId', regData.paperId);

        for (const key in formData) {
            if (formData[key]) data.append(key, formData[key]);
        }

        try {
            const res = await fetch(`${API_BASE_URL}/api/complete-profile`, {
                method: 'POST',
                body: data,
            });
            const result = await res.json();
            if (result.success) {
                const fullData = { ...regData, ...formData };
                setStep(3);
                triggerDownload(fullData);
            } else {
                setError(result.message || 'Failed to update profile.');
            }
        } catch (err) {
            setError('An error occurred while submitting.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto my-12 px-4 roboto">
            {/* STEP 1: VERIFICATION */}
            {step === 1 && (
                <div className="max-w-xl mx-auto bg-white p-8 shadow-xl rounded-lg border-t-4" style={{ borderColor: primaryColor }}>
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold tinos-bold mb-2" style={{ color: primaryColor }}>Verify Your Payment</h2>
                        <p className="text-gray-600 text-sm">Enter your transaction details to complete your profile.</p>
                    </div>

                    <form onSubmit={handleVerify} className="space-y-5">
                        <div className="form-control">
                            <label className="label font-semibold dark:text-[#923330]">Transaction ID (from SSLCommerz) *</label>
                            <input 
                                type="text" 
                                placeholder="e.g., SSLCZ_ABC123..." 
                                className="input input-bordered w-full focus:outline-none focus:border-[#923330]"
                                value={verification.transactionId}
                                onChange={(e) => setVerification({...verification, transactionId: e.target.value})}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label font-semibold dark:text-[#923330]">Registered Email *</label>
                                <input 
                                    type="email" 
                                    placeholder="email@example.com" 
                                    className="input input-bordered w-full focus:outline-none focus:border-[#923330]"
                                    value={verification.email}
                                    onChange={(e) => setVerification({...verification, email: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="form-control">
                                <label className="label font-semibold dark:text-[#923330]">Paper ID *</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g., 101" 
                                    className="input input-bordered w-full focus:outline-none focus:border-[#923330]"
                                    value={verification.paperId}
                                    onChange={(e) => setVerification({...verification, paperId: e.target.value})}
                                    required
                                />
                            </div>
                        </div>
                        {error && (
                            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded flex items-center gap-3 animate-pulse my-4">
                                <svg className="w-5 h-5 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                                <p className="text-red-700 text-sm font-bold">{error}</p>
                            </div>
                        )}
                        <button 
                            type="submit" 
                            className="btn w-full text-white border-none mt-4 hover:opacity-90" 
                            style={{ backgroundColor: primaryColor }}
                            disabled={loading}
                        >
                            {loading ? <span className="loading loading-spinner"></span> : 'Verify & Continue'}
                        </button>
                    </form>
                </div>
            )}

            {/* STEP 2: PROFILE FORM */}
            {step === 2 && (
                <div className="bg-white p-8 shadow-xl rounded-lg border-t-4" style={{ borderColor: primaryColor }}>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b pb-6">
                        <div>
                            <h2 className="text-3xl font-bold tinos-bold" style={{ color: primaryColor }}>Complete Your Profile</h2>
                            <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest font-bold">
                                Category: <span style={{ color: primaryColor }}>{regData?.category}</span> | PID: {regData?.paperId}
                            </p>
                        </div>
                        <div className="mt-4 md:mt-0 text-left md:text-right">
                            <p className="text-[10px] font-bold text-gray-400">TRANSACTION ID</p>
                            <p className="text-sm font-mono font-bold text-emerald-600">{regData?.transactionId}</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Academic Section */}
                        <section className="space-y-4">
                            <h3 className="font-bold text-lg border-b pb-2" style={{ color: primaryColor }}>Academic Details</h3>
                            <div className="form-control">
                                <label className="label font-semibold dark:text-[#923330]">Full Paper Title *</label>
                                <input 
                                    name="paperTitle"
                                    required
                                    className="input input-bordered w-full focus:outline-none focus:border-[#923330]"
                                    placeholder="Enter your accepted paper title"
                                    value={formData.paperTitle}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label font-semibold dark:text-[#923330]">Affiliation (Uni/Org) *</label>
                                    <input 
                                        name="affiliation"
                                        required
                                        className="input input-bordered w-full focus:outline-none focus:border-[#923330]"
                                        placeholder="Your University or Organization"
                                        value={formData.affiliation}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-control">
                                    <label className="label font-semibold dark:text-[#923330]">Mobile Number *</label>
                                    <input 
                                        name="mobile"
                                        required
                                        type="tel"
                                        className="input input-bordered w-full focus:outline-none focus:border-[#923330]"
                                        placeholder="e.g., 88017..."
                                        value={formData.mobile}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Address Section */}
                        <section className="space-y-4">
                            <h3 className="font-bold text-lg border-b pb-2" style={{ color: primaryColor }}>Contact Address</h3>
                            <div className="form-control flex flex-col">
                                <label className="label font-semibold dark:text-[#923330]">Full Postal Address *</label>
                                <textarea 
                                    name="address"
                                    required
                                    className="textarea textarea-bordered w-full h-24 focus:outline-none focus:border-[#923330]"
                                    placeholder="Full Postal Address"
                                    value={formData.address}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                <div className="form-control">
                                    <label className="label font-semibold dark:text-[#923330]">City</label>
                                    <input name="city" required className="input input-bordered input-sm focus:outline-none focus:border-[#923330]" onChange={handleChange} />
                                </div>
                                <div className="form-control">
                                    <label className="label font-semibold dark:text-[#923330]">State</label>
                                    <input name="state" required className="input input-bordered input-sm focus:outline-none focus:border-[#923330]" onChange={handleChange} />
                                </div>
                                <div className="form-control">
                                    <label className="label font-semibold dark:text-[#923330]">Country</label>
                                    <input name="country" required className="input input-bordered input-sm focus:outline-none focus:border-[#923330]" onChange={handleChange} />
                                </div>
                                <div className="form-control">
                                    <label className="label font-semibold dark:text-[#923330]">Zip</label>
                                    <input name="zip" required className="input input-bordered input-sm focus:outline-none focus:border-[#923330]" onChange={handleChange} />
                                </div>
                            </div>
                        </section>

                        {/* Presenter Section */}
                        <section className="p-6 bg-gray-50 rounded-lg space-y-4 border border-gray-200">
                            <h3 className="font-bold text-lg text-gray-800 border-b pb-2">Presenter Information</h3>
                            <div className="form-control flex flex-col">
                                <label className="label font-semibold text-xs">Presenter Full Name *</label>
                                <input name="presenterName" required className="input input-bordered input-sm bg-white focus:outline-none focus:border-[#923330]" onChange={handleChange} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label font-semibold text-xs">Presenter Email *</label>
                                    <input name="presenterEmail" type="email" required className="input input-bordered input-sm bg-white focus:outline-none focus:border-[#923330]" onChange={handleChange} />
                                </div>
                                <div className="form-control">
                                    <label className="label font-semibold text-xs">Presenter Mobile *</label>
                                    <input name="presenterMobile" type="tel" required className="input input-bordered input-sm bg-white focus:outline-none focus:border-[#923330]" onChange={handleChange} />
                                </div>
                            </div>
                        </section>

                        {/* Logistics */}
                        <section className="space-y-4">
                            <h3 className="font-bold text-lg border-b pb-2" style={{ color: primaryColor }}>Conference Logistics</h3>
                            <div className="form-control max-w-xs">
                                <label className="label font-semibold dark:text-[#923330]">Presentation Mode *</label>
                                <select name="presentationMode" className="select select-bordered select-sm focus:outline-none focus:border-[#923330]" onChange={handleChange}>
                                    <option value="Offline">Offline (In-Person)</option>
                                    <option value="Online">Online (Virtual)</option>
                                </select>
                            </div>
                        </section>

                        {error && (
                            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded flex items-center gap-3 animate-pulse my-4">
                                <svg className="w-5 h-5 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                                <p className="text-red-700 text-sm font-bold">{error}</p>
                            </div>
                        )}

                        <div className="pt-6 border-t">
                            <button 
                                type="submit" 
                                className="btn w-full text-white border-none h-14 hover:opacity-90" 
                                style={{ backgroundColor: primaryColor }}
                                disabled={loading}
                            >
                                {loading ? <span className="loading loading-spinner"></span> : 'Submit Registration Details'}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* STEP 3: SUCCESS */}
            {step === 3 && (
                <div className="max-w-xl mx-auto bg-white p-10 shadow-xl rounded-lg text-center border-t-4 border-emerald-500">
                    <div className="inline-flex p-4 bg-emerald-50 rounded-full mb-6">
                        <svg className="w-16 h-16 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-bold tinos-bold text-gray-800 mb-4">
                        {isAlreadyComplete ? 'Profile Already Completed' : 'Registration Complete!'}
                    </h2>
                    <p className="text-gray-600 mb-8">
                        {isAlreadyComplete 
                            ? 'Our records show that you have already completed your registration profile.' 
                            : 'Thank you for completing your registration profile for PECCII 2026.'}
                    </p>

                    <button 
                        onClick={() => triggerDownload(isAlreadyComplete ? regData : { ...regData, ...formData })}
                        disabled={downloading}
                        className="btn w-full text-white border-none flex items-center gap-2 hover:opacity-90"
                        style={{ backgroundColor: primaryColor }}
                    >
                        {downloading ? (
                            <span className="loading loading-spinner"></span>
                        ) : 'Download Registration Receipt'}
                    </button>

                    <div className="mt-8 pt-8 border-t">
                        <button 
                            onClick={() => window.location.href = '/'}
                            className="btn btn-ghost text-gray-400"
                        >
                            Return to Homepage
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CompleteProfile;

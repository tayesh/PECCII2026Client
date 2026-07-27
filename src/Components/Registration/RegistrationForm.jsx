
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

const PaymentPhase = () => {
    const primaryColor = '#923330';
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        paperId: '',
        fullName: '',
        email: '',
        category: 'Non-IEEE Member - General Author',
        additionalPapers: 0,
        paymentCurrency: 'Local (BDT)',
        ieeeProof: null,
        studentProof: null
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (name === 'paperId') setError('');
    };

    const handleFileChange = (e) => {
        const { name, files } = e.target;
        const file = files[0];
        
        if (file && file.size > 5 * 1024 * 1024) {
            setError(`${name === 'ieeeProof' ? 'IEEE Proof' : 'Studentship Proof'} exceeds 5MB limit.`);
            e.target.value = ''; // Clear the input
            setFormData(prev => ({ ...prev, [name]: null }));
            return;
        }
        
        setError('');
        setFormData(prev => ({ ...prev, [name]: file }));
    };

    const calculateTotalFee = () => {
        const fees = {
            'IEEE Member - General Author': { 'BDT': 8000, 'USD': 250 },
            'IEEE Member - Student Author': { 'BDT': 6000, 'USD': 200 },
            'IEEE Member - Life Member': { 'BDT': 6000, 'USD': 200 },
            'Non-IEEE Member - General Author': { 'BDT': 10000, 'USD': 300 },
            'Non-IEEE Member - Student Author': { 'BDT': 8000, 'USD': 250 },
            'Non-IEEE Member - Participant': { 'BDT': 8000, 'USD': 250 },
        };

        const base = fees[formData.category] || { BDT: 8000, USD: 250 };
        const extraPerPaperBDT = 5000;
        const extraPerPaperUSD = 100;
        const extraCount = parseInt(formData.additionalPapers) || 0;

        return {
            totalBDT: base.BDT + (extraCount * extraPerPaperBDT),
            totalUSD: base.USD + (extraCount * extraPerPaperUSD)
        };
    };

    const totals = calculateTotalFee();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const data = new FormData();
        for (const key in formData) {
            if (formData[key] !== null) {
                data.append(key, formData[key]);
            }
        }

        try {
            const registerUrl = `${API_BASE_URL}/api/register`;
            const response = await fetch(registerUrl, {
                method: 'POST',
                body: data,
            });

            const result = await response.json();

            if (response.ok && result.status === 'SUCCESS') {
                window.location.href = result.GatewayPageURL;
            } else {
                setError(result.message || 'Payment initiation failed.');
            }
        } catch (err) {
            setError('An error occurred. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto my-10 p-8 bg-white shadow-xl rounded-lg border-t-4" style={{ borderColor: primaryColor }}>
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold tinos-bold mb-2" style={{ color: primaryColor }}>Phase 1: Registration Payment</h2>
                <p className="text-gray-600 text-sm">
                    Complete this form to pay the registration fee. After successful payment, you will be able to complete your profile.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 roboto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-control">
                        <label className="label font-semibold dark:text-[#923330]">Paper ID *</label>
                        <input 
                            type="text" 
                            name="paperId"
                            value={formData.paperId}
                            required 
                            placeholder="e.g., 101 (or 0000 for participant)" 
                            className="input input-bordered w-full focus:outline-none focus:border-[#923330]" 
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-control">
                        <label className="label font-semibold dark:text-[#923330]">Author's Full Name *</label>
                        <input 
                            type="text" 
                            name="fullName"
                            value={formData.fullName}
                            required 
                            placeholder="Enter your full name" 
                            className="input input-bordered w-full focus:outline-none focus:border-[#923330]" 
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-control">
                    <label className="label font-semibold dark:text-[#923330]">Email Address *</label>
                    <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        required 
                        placeholder="Enter your email" 
                        className="input input-bordered w-full focus:outline-none focus:border-[#923330]" 
                        onChange={handleChange}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="form-control">
                        <label className="label font-semibold dark:text-[#923330]">Payment Currency *</label>
                        <select 
                            name="paymentCurrency"
                            value={formData.paymentCurrency}
                            className="select select-bordered w-full focus:outline-none focus:border-[#923330]"
                            onChange={handleChange}
                        >
                            <option value="Local (BDT)">Local (BDT)</option>
                            <option value="Foreign (USD)">Foreign (USD)</option>
                        </select>
                    </div>
                    <div className="form-control">
                        <label className="label font-semibold dark:text-[#923330]">Registration Category *</label>
                        <select 
                            name="category" 
                            className="select select-bordered w-full focus:outline-none focus:border-[#923330]"
                            onChange={handleChange}
                            value={formData.category}
                        >
                            <option value="IEEE Member - General Author">IEEE Member - General Author</option>
                            <option value="IEEE Member - Student Author">IEEE Member - Student Author</option>
                            <option value="IEEE Member - Life Member">IEEE Member - Life Member</option>
                            <option value="Non-IEEE Member - General Author">Non-IEEE Member - General Author</option>
                            <option value="Non-IEEE Member - Student Author">Non-IEEE Member - Student Author</option>
                            <option value="Non-IEEE Member - Participant">Non-IEEE Member - Participant</option>
                        </select>
                    </div>
                </div>

                <div className="form-control">
                    <label className="label font-semibold dark:text-[#923330]">Number of Additional Papers</label>
                    <input 
                        type="number" 
                        name="additionalPapers"
                        min="0"
                        value={formData.additionalPapers}
                        className="input input-bordered w-full focus:outline-none focus:border-[#923330]" 
                        onChange={handleChange}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                        (5000 BDT or 100 USD per additional paper)
                    </p>
                </div>

                {/* Necessary Uploads Section */}
                {(formData.category.toLowerCase().includes('ieee member') && !formData.category.toLowerCase().startsWith('non-')) || formData.category.toLowerCase().includes('student') ? (
                    <div className="space-y-4 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                        <h3 className="font-bold text-[#923330] border-b pb-2 text-sm">Necessary Uploads (PDF Only, Max 5MB)</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {(formData.category.toLowerCase().includes('ieee member') && !formData.category.toLowerCase().startsWith('non-')) && (
                                <div className="form-control">
                                    <label className="label font-bold text-blue-700 text-xs">IEEE Membership Proof *</label>
                                    <input 
                                        type="file" 
                                        name="ieeeProof" 
                                        accept=".pdf" 
                                        required 
                                        className="file-input file-input-bordered file-input-sm w-full bg-white" 
                                        onChange={handleFileChange} 
                                    />
                                </div>
                            )}
                            {formData.category.toLowerCase().includes('student') && (
                                <div className="form-control">
                                    <label className="label font-bold text-emerald-700 text-xs">Studentship Proof (ID/Cert) *</label>
                                    <input 
                                        type="file" 
                                        name="studentProof" 
                                        accept=".pdf" 
                                        required 
                                        className="file-input file-input-bordered file-input-sm w-full bg-white" 
                                        onChange={handleFileChange} 
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                ) : null}

                {/* Fee Summary Section */}
                <div className="p-6 bg-red-50/50 rounded-2xl border-2 border-dashed border-[#923330]/20 flex flex-col items-center">
                    <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-2">Total Payable Amount</p>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-12 items-center">
                        <div className={`text-center transition-all ${formData.paymentCurrency.includes('BDT') ? 'scale-110' : 'opacity-50'}`}>
                            <p className="text-2xl font-black text-[#923330]">{totals.totalBDT.toLocaleString()} BDT</p>
                            <p className="text-[10px] font-bold text-gray-400">LOCAL CURRENCY</p>
                        </div>
                        <div className="h-10 w-px bg-gray-200 hidden sm:block"></div>
                        <div className={`text-center transition-all ${formData.paymentCurrency.includes('USD') ? 'scale-110' : 'opacity-50'}`}>
                            <p className="text-2xl font-black text-[#923330]">${totals.totalUSD.toLocaleString()} USD</p>
                            <p className="text-[10px] font-bold text-gray-400">FOREIGN CURRENCY</p>
                        </div>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-4 italic">
                        * Final amount will be processed in <strong>{formData.paymentCurrency.includes('BDT') ? 'BDT' : 'USD'}</strong>
                    </p>
                </div>

                {error && (
                    <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded flex items-center gap-3 animate-pulse">
                        <svg className="w-5 h-5 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        <p className="text-red-700 text-sm font-bold">{error}</p>
                    </div>
                )}
                
                <div className="pt-4">
                    <button 
                        type="submit" 
                        className="btn w-full text-white border-none hover:opacity-90" 
                        style={{ backgroundColor: primaryColor }}
                        disabled={loading}
                    >
                        {loading ? (
                            <span className="loading loading-spinner"></span>
                        ) : 'Proceed to Payment'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PaymentPhase;

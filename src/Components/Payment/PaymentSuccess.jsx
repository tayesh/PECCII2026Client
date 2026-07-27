import React, { useEffect, useState, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { generateReceipt } from '../../utils/generateReceipt';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const transactionId = searchParams.get('transaction_id');
    const [message, setMessage] = useState('Verifying payment, please wait...');
    const [receiptData, setReceiptData] = useState(null);
    const [downloading, setDownloading] = useState(false);
    const hasTriggeredDownload = useRef(false);

    useEffect(() => {
        if (transactionId) {
            fetchReceiptData();
        }
    }, [transactionId]);

    const fetchReceiptData = async () => {
        try {
            const dataUrl = `${API_BASE_URL}/api/payment/receipt-data/${transactionId}`;
            const response = await fetch(dataUrl);
            const result = await response.json();
            
            if (result.success) {
                setReceiptData(result.data);
                setMessage('Payment Verified.');
                
                // Automatic trigger (ONLY ONCE)
                if (!hasTriggeredDownload.current) {
                    hasTriggeredDownload.current = true;
                    try {
                        await generateReceipt(result.data);
                        setMessage('Payment Verified. Receipt downloaded.');
                    } catch (err) {
                        console.error('Auto-download error:', err);
                        setMessage('Verification complete. Please download manually.');
                    }
                }
            } else {
                setMessage(result.message || 'Could not retrieve receipt data.');
            }
        } catch (error) {
            setMessage('An error occurred while fetching your receipt.');
        }
    };

    const handleManualDownload = async () => {
        if (receiptData) {
            setDownloading(true);
            try {
                await generateReceipt(receiptData);
            } catch (err) {
                alert('Download failed. Please try again.');
            } finally {
                setDownloading(false);
            }
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4 roboto">
            <div className="max-w-md w-full bg-white p-10 shadow-2xl rounded-3xl text-center border border-gray-100">
                <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-12 h-12 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>

                <h2 className="text-3xl font-black text-gray-800 mb-2">Payment Successful!</h2>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed px-4">
                    Thank you for your registration. Your transaction has been confirmed and your payment is complete.
                </p>

                {/* Receipt Section */}
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-8">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Transaction Status</p>
                    <p className="text-xs font-bold text-[#923330] mb-4 uppercase">{message}</p>
                    
                    {receiptData ? (
                        <button 
                            onClick={handleManualDownload}
                            disabled={downloading}
                            className="w-full flex items-center justify-center gap-2 py-3 bg-[#923330] hover:bg-[#7d2b29] text-white rounded-xl font-bold transition-all shadow-lg shadow-red-900/20 text-sm"
                        >
                            {downloading ? (
                                <span className="loading loading-spinner loading-xs"></span>
                            ) : (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                                </svg>
                            )}
                            Download Payment Receipt
                        </button>
                    ) : (
                        <div className="py-3 text-gray-400 text-sm italic">Finding your receipt details...</div>
                    )}
                </div>

                {/* Next Steps */}
                <div className="space-y-4">
                    <div className="p-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl shadow-xl shadow-emerald-500/20">
                        <Link 
                            to="/complete-registration-details" 
                            state={{ transactionId, email: receiptData?.email, paperId: receiptData?.paperId }}
                            className="block w-full bg-white hover:bg-emerald-50 text-emerald-600 font-black py-4 px-4 rounded-[14px] transition-all uppercase tracking-wider text-sm border-2 border-emerald-100"
                        >
                            Phase 2: Complete Your Profile
                        </Link>
                    </div>
                    
                    <div className="flex items-center gap-2 justify-center text-emerald-600 font-bold text-[10px] uppercase tracking-widest">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>
                        Required for publication
                    </div>

                    <Link to="/" className="block w-full text-gray-400 hover:text-[#923330] font-bold py-2 px-4 transition-colors text-xs uppercase tracking-widest mt-4">
                        Return to Homepage
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;

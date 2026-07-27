import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const PaymentFail = () => {
    const [searchParams] = useSearchParams();
    const transactionId = searchParams.get('transaction_id');

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
            <div className="max-w-md w-full bg-white p-8 shadow-lg rounded-lg text-center">
                <svg className="w-20 h-20 text-red-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <h2 className="text-3xl font-bold text-gray-800 mt-4">Payment Failed</h2>
                <p className="text-gray-600 mt-2">
                    Unfortunately, we were unable to process your payment. Please try again or use a different payment method.
                </p>
                {transactionId && (
                    <p className="text-sm text-gray-500 mt-4">
                        Transaction ID: <span className="font-semibold">{transactionId}</span>
                    </p>
                )}
                <div className="mt-8">
                    <Link to="/peregistration-formccii26" className="text-white bg-[#923330] hover:bg-[#7d2b29] font-semibold py-2 px-4 rounded">
                        Try Again
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentFail;

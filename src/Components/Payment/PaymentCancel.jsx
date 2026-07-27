import React from 'react';
import { Link } from 'react-router-dom';

const PaymentCancel = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
            <div className="max-w-md w-full bg-white p-8 shadow-lg rounded-lg text-center">
                <svg className="w-20 h-20 text-yellow-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <h2 className="text-3xl font-bold text-gray-800 mt-4">Payment Cancelled</h2>
                <p className="text-gray-600 mt-2">
                    Your payment process was cancelled. You can go back to the registration form if you want to try again.
                </p>
                <div className="mt-8">
                    <Link to="/peregistration-formccii26" className="text-white bg-[#923330] hover:bg-[#7d2b29] font-semibold py-2 px-4 rounded">
                        Back to Registration
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentCancel;

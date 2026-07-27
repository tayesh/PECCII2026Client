import React from 'react';

const Maintenance = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 sansation-regular">
            <div className="p-10 bg-white rounded-lg shadow-xl text-center">
                <div className="mb-4">
                    <img 
                        src="https://i.ibb.co.com/7dr72xXg/image.png" 
                        alt="Gear" 
                        className="w-24 h-24 mx-auto mb-4 animate-spin-slow" 
                    />
                    <svg 
                        className="w-16 h-16 mx-auto text-primary" 
                        xmlns="http://www.w3.org/2000/svg" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                    >
                        <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth="2" 
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
                        />
                    </svg>
                </div>
                <h1 className="text-4xl font-bold text-primary mb-2">Under Maintenance</h1>
                <p className="text-gray-600 text-lg">
                    Our website is currently undergoing scheduled maintenance. 
                    <br />
                    We should be back shortly. Thank you for your patience.
                </p>
            </div>
        </div>
    );
};

export default Maintenance;

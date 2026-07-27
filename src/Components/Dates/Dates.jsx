import React, { useState, useEffect, useRef } from 'react';

const Dates = () => {
    const [displayedDates, setDisplayedDates] = useState({
        paper: "▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊",
        notification: "▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊",
        camera: "▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊",
        registration: "▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊",
        conference: "▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊▊"
    });
    const [hasAnimated, setHasAnimated] = useState(false);
    const sectionRef = useRef(null);

    const dates = {
        paper: "March 14, 2026",
        notification: "May 07, 2026",
        camera: "May 24, 2026",
        registration: "May 24, 2026",
        conference: "June 17-18, 2026"
    };

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    const decryptText = (text, key) => {
        const totalSteps = 20; // Number of scrambling steps before revealing
        let currentStep = 0;

        const interval = setInterval(() => {
            currentStep++;

            if (currentStep <= totalSteps) {
                // Scrambling phase - show random characters
                const scrambled = text.split('').map((char, index) => {
                    if (char === ' ') return ' ';
                    if (char === '–') return '–';
                    if (char === ',') return ',';
                    // Show more random characters in early steps
                    if (currentStep < totalSteps - 3) {
                        return characters[Math.floor(Math.random() * characters.length)];
                    }
                    // In last few steps, start revealing actual characters
                    return Math.random() > 0.5 ? text[index] : characters[Math.floor(Math.random() * characters.length)];
                }).join('');

                setDisplayedDates(prev => ({ ...prev, [key]: scrambled }));
            } else {
                // Final reveal
                setDisplayedDates(prev => ({ ...prev, [key]: text }));
                clearInterval(interval);
            }
        }, 80); // Speed of scrambling
    };

    const startDecryptAnimation = () => {
        if (hasAnimated) return;
        setHasAnimated(true);

        // Start animations with delays between each date
        setTimeout(() => decryptText(dates.paper, 'paper'), 200);
        setTimeout(() => decryptText(dates.notification, 'notification'), 800);
        setTimeout(() => decryptText(dates.camera, 'camera'), 1400);
        setTimeout(() => decryptText(dates.registration, 'registration'), 2000);
        setTimeout(() => decryptText(dates.conference, 'conference'), 2600);
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated) {
                    startDecryptAnimation();
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [hasAnimated]);

    return (
        <div ref={sectionRef} className="my-12 md:mx-32">
            <div className="col-span-3 lg:col-span-1 opacity-0 [animation:fadeIn_0.8s_ease-in-out_0.5s_forwards]">
                <h2 className="text-3xl tinos-bold font-semibold text-center mb-6 text-gray-800 dark:text-[#923330]">IMPORTANT DATES</h2>
                <div className="divider divider-error opacity-0 [animation:slideInRight_0.6s_ease-in-out_0.6s_forwards]"></div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center p-5 rounded-lg shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_0.7s_forwards]">
                        <p className="font-semibold text-lg text-gray-700">Paper Submission Deadline</p>
                        <span className="min-w-48 lg:min-w-64 text-center animated-gradient-pink text-white font-bold lg:px-3 rounded-full shadow-md font-mono min-h-[44px] flex flex-col items-center justify-center tracking-wider lg:text-lg border-2 border-white/30">
                            <span className="text-sm line-through tracking-">February 20, 2026</span>
                            <span className="text-sm line-through tracking-">March 07, 2026</span>
                            <span>{displayedDates.paper}</span>
                            <span className="text-sm tracking-normal">[Submission Closed]</span>
                        </span>
                    </div>

                    <div className="flex justify-between items-center p-5 rounded-lg shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_0.8s_forwards]">
                        <p className="font-semibold text-lg text-gray-700">Notification of Acceptance</p>
                        <span className="min-w-48 lg:min-w-64 text-center animated-gradient-pink text-white font-bold lg:px-3 rounded-full shadow-md font-mono min-h-[44px] flex flex-col items-center justify-center tracking-wider lg:text-lg border-2 border-white/30">
                            <span className="text-sm line-through tracking-">April 15, 2026  May 01,2026</span>
                            <span>{displayedDates.notification}</span>
                        </span>
                    </div>



                    <div className="flex justify-between items-center p-5 rounded-lg shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_1.0s_forwards]">
                        <p className="font-semibold text-lg text-gray-700">Registration Deadline</p>
                        <span className="min-w-48 lg:min-w-64 text-center animated-gradient-pink text-white font-bold lg:px-3 rounded-full shadow-md font-mono min-h-[44px] flex flex-col items-center justify-center tracking-wider lg:text-lg border-2 border-white/30">
                            <span className="text-sm line-through tracking-">May 20, 2026</span>
                            
                            <span>{displayedDates.registration}</span>
                        </span>
                    </div>
                    <div className="flex justify-between items-center p-5 rounded-lg shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_0.9s_forwards]">
                        <p className="font-semibold text-lg text-gray-700">Camera-Ready Submission</p>
                        <span className="min-w-48 lg:min-w-64 text-center animated-gradient-pink text-white font-bold lg:px-3 rounded-full shadow-md font-mono min-h-[44px] flex flex-col items-center justify-center tracking-wider lg:text-lg border-2 border-white/30">
                            <span className="text-sm line-through tracking-">May 06, 2026 May 20, 2026 <br /> May 22, 2026</span>
                            
                            <span>{displayedDates.camera}</span>
                        </span>
                    </div>

                    <div className="flex justify-between items-center p-5 rounded-lg shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_1.1s_forwards]">
                        <p className="font-semibold text-lg text-gray-700">Conference Date</p>
                        <span className="min-w-48 lg:min-w-64 text-center animated-gradient-green text-white font-bold lg:px-3 rounded-full shadow-md font-mono min-h-[44px] flex items-center justify-center tracking-wider lg:text-lg text-sm border-2 border-white/30">
                            {displayedDates.conference}
                        </span>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideInLeft {
                    from { transform: translateX(-20px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideInRight {
                    from { transform: translateX(20px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                
                .font-mono {
                    font-family: 'Courier New', Monaco, monospace;
                    letter-spacing: 1px;
                }
            `}</style>
        </div>
    );
};

export default Dates;
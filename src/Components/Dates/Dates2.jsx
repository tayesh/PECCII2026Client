import React, { useState, useEffect, useRef } from 'react';

const Dates2 = () => {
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
        notification: "April 15, 2026", 
        camera: "May 06, 2026",
        registration: "May 20, 2026",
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
        <div ref={sectionRef} className="w-[25%]">
            <div className="col-span-3 lg:col-span-1 opacity-0 [animation:fadeIn_0.8s_ease-in-out_0.5s_forwards]">
                

                <div className="space-y-4">
                    <div className="flex flex-col justify-between items-center p-5 rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_0.7s_forwards]">
                        <p className="font-semibold text-lg text-gray-700">Paper Submission Deadline</p>
                        <span className="w-64 text-center animated-gradient-pink text-white font-bold rounded-full p-3 shadow-md font-mono min-h-[44px] flex flex-col items-center justify-center tracking-wider text-lg border-2 border-white/30">
                            <span className="text-sm line-through tracking-normal">February 20, 2026</span>
                            <span className="text-sm line-through tracking-normal">March 07, 2026</span>
                            <span>{displayedDates.paper}</span>
                        </span>
                    </div>

                    <div className="flex flex-col justify-between items-center p-5 rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_0.8s_forwards]">
                        <p className="font-semibold text-lg text-gray-700">Notification of Acceptance</p>
                        <span className="w-64 text-center animated-gradient-purple text-white font-bold rounded-full p-3 shadow-md font-mono min-h-[44px] flex items-center justify-center tracking-wider text-lg border-2 border-white/30">
                            {displayedDates.notification}
                        </span>
                    </div>

                    <div className="flex flex-col justify-between items-center p-5 rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_0.9s_forwards]">
                        <p className="font-semibold text-lg text-gray-700">Camera-Ready Submission</p>
                        <span className="w-64 text-center animated-gradient-blue text-white font-bold rounded-full p-3 shadow-md font-mono min-h-[44px] flex items-center justify-center tracking-wider text-lg border-2 border-white/30">
                            {displayedDates.camera}
                        </span>
                    </div>

                    <div className="flex flex-col justify-between items-center p-5 rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_1.0s_forwards]">
                        <p className="font-semibold text-lg text-gray-700">Registration Deadline</p>
                        <span className="w-64 text-center animated-gradient-amber text-white font-bold rounded-full p-3 shadow-md font-mono min-h-[44px] flex items-center justify-center tracking-wider text-lg border-2 border-white/30">
                            {displayedDates.registration}
                        </span>
                    </div>

                    <div className="flex flex-col justify-between items-center p-5 rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_1.1s_forwards]">
                        <p className="font-semibold text-lg text-gray-700">Conference Date</p>
                        <span className="w-64 text-center animated-gradient-green text-white font-bold rounded-full p-3 shadow-md font-mono min-h-[44px] flex items-center justify-center tracking-wider text-lg border-2 border-white/30">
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

export default Dates2;
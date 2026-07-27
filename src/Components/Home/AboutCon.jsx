import React, { useState, useEffect, useRef } from 'react';

const AboutCon = () => {
    const [displayedDates, setDisplayedDates] = useState({
        paper: "",
        notification: "",
        camera: "",
        registration: "",
        conference: ""
    });
    const [hasAnimated, setHasAnimated] = useState(false);
    const sectionRef = useRef(null);

    const originalDates = {
        paper: "March 14, 2026",
        notification: "May 07, 2026",
        camera: "May 24, 2026",
        registration: "May 24, 2026",
        conference: "June 17-18, 2026"
    };

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    const decryptText = (text, key) => {
        const totalSteps = 15;
        let currentStep = 0;

        const interval = setInterval(() => {
            currentStep++;

            if (currentStep <= totalSteps) {
                // Scrambling phase
                const scrambled = text.split('').map((char, index) => {
                    if (char === ' ') return ' ';
                    if (char === '–') return '–';
                    if (char === ',') return ',';
                    if (currentStep < totalSteps - 2) {
                        return characters[Math.floor(Math.random() * characters.length)];
                    }
                    return Math.random() > 0.3 ? text[index] : characters[Math.floor(Math.random() * characters.length)];
                }).join('');

                setDisplayedDates(prev => ({ ...prev, [key]: scrambled }));
            } else {
                setDisplayedDates(prev => ({ ...prev, [key]: text }));
                clearInterval(interval);
            }
        }, 60);
    };

    const startDecryptAnimation = () => {
        if (hasAnimated) return;
        setHasAnimated(true);

        setTimeout(() => decryptText(originalDates.paper, 'paper'), 200);
        setTimeout(() => decryptText(originalDates.notification, 'notification'), 500);
        setTimeout(() => decryptText(originalDates.camera, 'camera'), 800);
        setTimeout(() => decryptText(originalDates.registration, 'registration'), 1100);
        setTimeout(() => decryptText(originalDates.conference, 'conference'), 1400);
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
        <div ref={sectionRef} className="my-16 ">
            {/* Original mx-20 preserved, only made responsive */}
            <div className="grid grid-cols-3 gap-12 mx-4 sm:mx-8 lg:mx-20">

                {/* About PUST Section - 100% unchanged with animations */}
                <div className="col-span-3 lg:col-span-2 bg-white/60 px-10 py-10 shadow-lg rounded-md">
                    <h2 className="text-3xl tinos-bold font-semibold opacity-0 [animation:fadeIn_0.8s_ease-in-out_forwards]">
                        About PECCII-2026
                    </h2>
                    <div className="divider divider-error opacity-0 [animation:slideInLeft_0.6s_ease-in-out_0.3s_forwards]"></div>
                    <p className="text-justify leading-9 opacity-0 mt-5 [animation:fadeIn_0.8s_ease-in-out_0.4s_forwards]">
                        Welcome to the International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure 2026 (PECCII 2026) organized by the Faculty of Engineering and Technology, Pabna University of Science and Technology, Pabna 6600, Bangladesh. The conference will be held in a hybrid mode on June 17-18, 2026 at the Pabna University of Science and Technology in Bangladesh. PECCII 2026 brings together researchers, academics, scientists, and industry professionals from around the globe to discuss the latest advancements and emerging trends across interdisciplinary engineering domains. Through this conference, we aim to transform advanced academic research into practical solutions for industry, fostering innovation, and collaboration. Researchers working in the relevant fields are encouraged to submit their novel or extended works for presentation at the conference and publication in the conference proceedings. All submitted papers will be double-blind peer-reviewed by the experts of the corresponding fields. Accepted papers will be submitted for inclusion into IEEE Xplore subject to meeting IEEE Xplore’s scope and quality requirements.
                    </p>
                </div>

                {/* Important Dates Section - 100% unchanged with animations */}
                <div className="col-span-3 py-8 lg:col-span-1 opacity-0 [animation:fadeIn_0.8s_ease-in-out_0.5s_forwards]">
                    <h2 className="text-3xl tinos-bold font-semibold text-center mb-6 text-gray-800 dark:text-[#923330]">IMPORTANT DATES</h2>
                    <div className="divider divider-error opacity-0 [animation:slideInRight_0.6s_ease-in-out_0.6s_forwards]"></div>

                    <div className="space-y-3">
                        <div className="flex justify-between flex-col items-center gap-2 px-5 py-2.5 rounded-br-xl rounded-tl-xl shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_0.7s_forwards]">
                            <p className="font-semibold text-base text-gray-700">Paper Submission Deadline</p>
                            <span className="animated-gradient-pink text-white font-semibold rounded-full px-9 py-1.5 shadow-md font-mono tracking-wide flex flex-col items-center justify-center">
                                <span className="text-sm line-through tracking-tighter">February 20, 2026</span>
                                <span className="text-sm line-through tracking-normal">March 07, 2026</span>
                                <span>{displayedDates.paper}</span>
                                <span className="text-sm tracking-normal">[Submission Closed]</span>
                            </span>
                        </div>

                        <div className="flex justify-between flex-col items-center gap-2 px-5 py-2.5 rounded-br-xl rounded-tl-xl  shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_0.8s_forwards]">
                            <p className="font-semibold text-base text-gray-700">Notification of Acceptance</p>
                            <span className="min-w-48 lg:min-w-64 text-center animated-gradient-pink text-white font-bold px-6 rounded-full shadow-md font-mono min-h-[44px] flex flex-col items-center justify-center tracking-wider lg:text-lg border-2 border-white/30">
                                <span className="text-sm line-through tracking-">April 15, 2026  May 01, 2026</span>
                                <span>{displayedDates.notification}</span>
                                <span className="text-sm tracking-normal">[Updated]</span>
                            </span>
                        </div>

                        <div className="flex justify-between flex-col items-center gap-2 px-5 py-2.5 rounded-br-xl rounded-tl-xl shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_1.0s_forwards]">
                            <p className="font-semibold text-base text-gray-700">Registration Deadline</p>
                            
                            <span className="min-w-48 lg:min-w-64 text-center animated-gradient-pink text-white font-bold lg:px-3 rounded-full shadow-md font-mono min-h-[44px] flex flex-col items-center justify-center tracking-wider lg:text-lg border-2 border-white/30">
                                <span className="text-sm line-through tracking-"> May 20, 2026</span>
                                <span>{displayedDates.registration}</span>
                            </span>
                        </div>

                        <div className="flex justify-between flex-col items-center gap-2 px-5 py-2.5 rounded-br-xl rounded-tl-xl shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_0.9s_forwards]">
                            <p className="font-semibold text-base text-gray-700">Camera-Ready Paper Submission</p>
                            <span className="min-w-48 lg:min-w-64 text-center animated-gradient-pink text-white font-bold lg:px-3 rounded-full shadow-md font-mono min-h-[44px] flex flex-col items-center justify-center tracking-wider lg:text-lg border-2 border-white/30">
                                <span className="text-sm line-through tracking-">May 06, 2026 May 20, 2026 <br /> May 22,2026 </span>
                                <span>{displayedDates.camera}</span>
                            </span>
                        </div>



                        <div className="flex justify-between flex-col items-center gap-2 px-5 py-2.5 rounded-br-xl rounded-tl-xl shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-white to-gray-50 border border-gray-200 opacity-0 [animation:fadeIn_0.5s_ease-in-out_1.1s_forwards]">
                            <p className="font-semibold text-base text-gray-700">Conference Date</p>
                            <span className="animated-gradient-green text-white font-semibold rounded-full px-4 py-1.5 shadow-md font-mono tracking-wide">
                                {displayedDates.conference}
                            </span>
                        </div>

                    </div>
                </div>
            </div>

            {/* Animations embedded directly in component */}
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
            `}</style>
        </div>
    );
};

export default AboutCon;
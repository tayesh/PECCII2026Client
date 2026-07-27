import React from 'react';
import { motion } from 'framer-motion';

const PresentationGuideline = () => {
    const cards = [
        {
            title: "Oral Presentation",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
            ),
            content: (
                <div className="space-y-4 text-gray-700">
                    <div>
                        <h4 className="font-bold text-[#923330] mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#923330] rounded-full"></span>
                            Time Allocation
                        </h4>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                            <li>Total Duration: 10 minutes</li>
                            <li>Presentation: 8 minutes</li>
                            <li>Q&A Session: 2 minutes</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-[#923330] mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#923330] rounded-full"></span>
                            Slide Format
                        </h4>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                            <li>Aspect Ratio: 16:9</li>
                            <li>Minimum Font Size: 24pt</li>
                            <li>Include slide numbers</li>
                            <li>Final file must be in **PDF or PPT format**</li>
                        </ul>
                    </div>
                </div>
            )
        },
        {
            title: "Virtual Presentation",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
            ),
            content: (
                <div className="space-y-4 text-gray-700">
                    <div>
                        <h4 className="font-bold text-[#923330] mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#923330] rounded-full"></span>
                            Technical Requirements
                        </h4>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                            <li>Stable internet connection</li>
                            <li>HD webcam (recommended)</li>
                            <li>Headphones with a built-in microphone</li>
                            <li>Quiet environment for the duration of the session</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-[#923330] mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#923330] rounded-full"></span>
                            Platform
                        </h4>
                        <p className="ml-4">**ZOOM** will be used for all virtual presentations.</p>
                    </div>
                </div>
            )
        },
        {
            title: "Presentation Tips",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0012 18.75c-1.03 0-1.9-.4-2.524-1.03l-.548-.547z" />
                </svg>
            ),
            content: (
                <div className="space-y-4 text-gray-700">
                    <div>
                        <h4 className="font-bold text-[#923330] mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#923330] rounded-full"></span>
                            Structure
                        </h4>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                            <li>Clear introduction and motivation</li>
                            <li>Well-defined methodology</li>
                            <li>Key results and findings</li>
                            <li>Concise conclusion</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-[#923330] mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 bg-[#923330] rounded-full"></span>
                            Best Practices
                        </h4>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                            <li>Practice your timing</li>
                            <li>Engage with the audience</li>
                            <li>Use clear visualizations</li>
                            <li>Prepare for questions</li>
                        </ul>
                    </div>
                </div>
            )
        }
    ];

    return (
        <div className="px-4 sm:px-8 md:px-20 py-10">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-7xl mx-auto"
            >
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#3c0a08] mb-4">
                        Presentation Guidelines
                    </h2>
                    <div className="w-24 h-1 bg-[#923330] mx-auto rounded-full"></div>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Detailed instructions for both oral and virtual presenters to ensure a smooth and professional conference experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border-t-4 border-[#923330] overflow-hidden group"
                        >
                            <div className="p-8">
                                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-[#923330] mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {card.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-[#3c0a08] mb-6">
                                    {card.title}
                                </h3>
                                <div className="border-t border-gray-100 pt-6">
                                    {card.content}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 bg-[#923330db] text-white p-8 rounded-3xl text-center shadow-lg"
                >
                    <p className="opacity-90">
                        All presenters are requested to follow these guidelines carefully to ensure a high-quality session for all participants.
                    </p>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default PresentationGuideline;

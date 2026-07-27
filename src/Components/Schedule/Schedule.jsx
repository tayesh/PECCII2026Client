import React from 'react';
import { motion } from 'framer-motion';

const Schedule = () => {
    const googleDriveLink = "https://drive.google.com/drive/u/0/folders/1DsCKGL3_JZ5SBIwA6vw5IvPFToBZFkvW"; 

    return (
        <div className='w-full pb-20'>
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center justify-center my-16 text-center">
                    <motion.h2 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className='text-4xl md:text-5xl font-bold uppercase tracking-wider text-[#923330] mb-6'
                    >
                        Conference Program Schedule
                    </motion.h2>
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "200px" }}
                        className="h-1.5 bg-[#923330] rounded-full mb-12"
                    ></motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-w-2xl w-full p-8 md:p-12 relative"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#923330]/5 rounded-bl-full -mr-10 -mt-10"></div>
                        
                        <div className="flex flex-col items-center space-y-8 relative z-10">
                            <div className="w-24 h-24 bg-[#923330]/10 rounded-2xl flex items-center justify-center mb-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#923330]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold text-gray-800">Complete Program Guide</h3>
                                <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
                                    The detailed technical program schedule for <strong>PECCII 2026</strong> is now available. 
                                    Access the program guide for a comprehensive overview of sessions, speakers, and timing.
                                </p>
                            </div>

                            <div className="w-full pt-4">
                                <a 
                                    href={googleDriveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#923330] hover:bg-[#3c0a08] text-white text-lg font-bold rounded-2xl transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.97] shadow-xl hover:shadow-2xl w-full sm:w-auto"
                                >
                                    <span>View Program Schedule</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </a>
                            </div>

                            <div className="text-sm text-gray-400 font-medium">
                                PDF Format
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Schedule;

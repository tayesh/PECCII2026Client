import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SpeakerCard = ({ speaker }) => {
    const [showBio, setShowBio] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 768;
            setIsMobile(mobile);
            // Show bio by default on desktop, hide by default on mobile
            if (!mobile) {
                setShowBio(true);
            }
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100 p-6 md:p-10"
        >
            {/* Speaker Image and metadata - Floated on desktop */}
            <div className="md:float-left md:w-1/3 w-full mb-6 md:mr-10 md:mb-4 flex flex-col items-center bg-[#f8f4f4] p-6 rounded-lg border border-gray-100">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-[#923330] shadow-lg mb-6">
                    <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.src = "https://via.placeholder.com/300?text=Speaker+Image";
                        }}
                    />
                </div>
                <h3 className="text-2xl font-bold text-[#923330] text-center">{speaker.name}</h3>
                <div className="text-center mt-2">
                    {speaker.designation.map((desc, index) => (
                        <p key={index} className="text-gray-700 font-semibold leading-tight">{desc}</p>
                    ))}
                </div>
                <div className="text-center mt-1">
                    {speaker.affiliation.map((aff, index) => (
                        <p key={index} className="text-gray-500 text-sm italic leading-tight">{aff}</p>
                    ))}
                </div>
                {speaker.googleScholar && (
                    <a
                        href={speaker.googleScholar}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 bg-[#923330] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#b0221d] transition-colors flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.547 11.249 14.967 9.5 12 9.5s-5.547 1.749-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
                        </svg>
                        Google Scholar
                    </a>
                )}
            </div>

            {/* Speaker Content - Wraps around the image section */}
            <div className="text-gray-800">
                <div className="mb-6">
                    <h4 className="text-xl font-bold text-[#923330] border-b-2 border-[#923330] inline-block mb-3">
                        Talk Title
                    </h4>
                    <p className="text-lg font-semibold text-gray-800 italic leading-relaxed">
                        "{speaker.talkTitle}"
                    </p>
                </div>

                <div className="mb-6">
                    <h4 className="text-xl font-bold text-[#923330] border-b-2 border-[#923330] inline-block mb-3">
                        Abstract
                    </h4>
                    <p className="text-gray-700 text-justify leading-relaxed">
                        {speaker.abstract}
                    </p>
                </div>




                <div className='lg:block hidden'>
                    <h4 className="text-xl font-bold text-[#923330] border-b-2 border-[#923330] inline-block mb-3">
                        Short Biography
                    </h4>
                    <div className="text-gray-700 text-justify leading-relaxed whitespace-pre-line">
                        {speaker.bio}
                    </div>
                </div>


                <div className="mt-4 lg:hidden">
                    {/* Only show button on mobile */}
                    {isMobile && (
                        <button
                            onClick={() => setShowBio(!showBio)}
                            className="bg-[#923330] text-white mx-auto px-6 py-2 rounded-lg font-semibold hover:bg-[#7d1717] transition-colors flex items-center gap-2 mb-4"
                        >
                            {showBio ? "Hide Biography" : "Show Biography"}
                            <span>{showBio ? "▲" : "▼"}</span>
                        </button>
                    )}

                    <AnimatePresence initial={false}>
                        {(showBio || !isMobile) && (
                            <motion.div
                                initial={isMobile ? { height: 0, opacity: 0 } : false}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden mt-2"
                            >
                                <h4 className="text-xl font-bold text-[#923330] border-b-2 border-[#923330] inline-block mb-3">
                                    Short Biography
                                </h4>
                                <p className="text-gray-700 text-justify leading-relaxed whitespace-pre-line">
                                    {speaker.bio}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Clearfix for the float */}
            <div className="clear-both"></div>
        </motion.div>
    );
};

export default SpeakerCard;

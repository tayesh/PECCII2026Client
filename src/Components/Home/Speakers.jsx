import React from 'react';
import { speakerData } from '../Speakers/speakerData';
import { Link } from 'react-router-dom';

const Speakers = () => {
    return (
        <div className="py-16">
            <h2 className="text-4xl font-bold text-center text-[#923330] mb-12">
                Keynote Speakers
            </h2>
            
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {speakerData.keynote.map((speaker) => (
                        <div key={speaker.id} className="group relative  bg-[#923330] dark:bg-[#92333080] rounded-lg shadow-lg overflow-hidden flex flex-col ">
                            {/* White Background Layer - Animates independently */}
                            <div className="absolute bottom-0 left-0 right-0 rounded-lg bg-white dark:bg-stone-300 transition-all duration-500 ease-in-out h-[99%] group-hover:h-[calc(100%-130px)] z-0"></div>
                            
                            {/* Content Layer - Remains stationary and visible with original colors */}
                            <div className="relative z-10 p-8 flex flex-col items-center justify-between h-full flex-1">
                                <div className="flex flex-col  items-center w-full">
                                    <div className="w-32 h-32 shadow-[0_12px_5px_-5px] shadow-black/20 rounded-full overflow-hidden mb-4 border-2 border-gray-200 shrink-0 bg-gray-50">
                                        <img 
                                            src={speaker.image} 
                                            alt={speaker.name} 
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.target.src = "https://via.placeholder.com/150?text=Speaker";
                                            }}
                                        />
                                    </div>
                                    <h3 className="text-xl font-bold text-center text-gray-800">
                                        {speaker.name}
                                    </h3>
                                    <div className="text-center mt-2">
                                        {speaker.designation.map((desc, index) => (
                                            <p key={index} className="text-[#923330] font-semibold text-sm leading-tight">
                                                {desc}
                                            </p>
                                        ))}
                                    </div>
                                    <div className="text-center mt-2">
                                        {speaker.affiliation.map((aff, index) => (
                                            <p key={index} className="text-gray-600 text-xs italic leading-tight">
                                                {aff}
                                            </p>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-col items-center mt-6 w-full">
                                    {speaker.googleScholar && (
                                        <a
                                            href={speaker.googleScholar}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs bg-[#923330] text-white px-4 py-2 rounded-full font-semibold border-2 border-transparent hover:bg-[#7d1717] flex items-center gap-1 shadow-sm transition-colors"
                                        >
                                            Google Scholar
                                        </a>
                                    )}
                                    
                                    <Link 
                                        to={`/speakers?role=Keynote Speakers`}
                                        className="mt-4 font-bold text-[#923330] hover:underline"
                                        onClick={() => window.scrollTo(0, 0)}
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {speakerData.invited.length > 0 && (
                    <>
                        <h2 className="text-4xl font-bold text-center text-[#923330] mb-12 mt-20">
                            Invited Speakers
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {speakerData.invited.map((speaker) => (
                                <div key={speaker.id} className="group relative bg-[#923330] dark:bg-[#92333080] rounded-lg shadow-lg overflow-hidden flex flex-col ">
                                    <div className="absolute bottom-0 left-0 right-0 rounded-lg bg-white dark:bg-stone-300 transition-all duration-500 ease-in-out h-[99%] group-hover:h-[calc(100%-130px)] z-0"></div>
                                    <div className="relative z-10 p-8 flex flex-col items-center justify-between h-full flex-1">
                                        <div className="flex flex-col  items-center w-full">
                                            <div className="w-32 h-32 shadow-[0_12px_5px_-5px] shadow-black/20 rounded-full overflow-hidden mb-4 border-2 border-gray-200 shrink-0 bg-gray-50">
                                                <img 
                                                    src={speaker.image} 
                                                    alt={speaker.name} 
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        e.target.src = "https://via.placeholder.com/150?text=Speaker";
                                                    }}
                                                />
                                            </div>
                                            <h3 className="text-xl font-bold text-center text-gray-800">
                                                {speaker.name}
                                            </h3>
                                            <div className="text-center mt-2">
                                                {speaker.designation.map((desc, index) => (
                                                    <p key={index} className="text-[#923330] font-semibold text-sm leading-tight">
                                                        {desc}
                                                    </p>
                                                ))}
                                            </div>
                                            <div className="text-center mt-2">
                                                {speaker.affiliation.map((aff, index) => (
                                                    <p key={index} className="text-gray-600 text-xs italic leading-tight">
                                                        {aff}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-center mt-6 w-full">
                                            {speaker.googleScholar && (
                                                <a
                                                    href={speaker.googleScholar}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs bg-[#923330] text-white px-4 py-2 rounded-full font-semibold border-2 border-transparent hover:bg-[#7d1717] flex items-center gap-1 shadow-sm transition-colors"
                                                >
                                                    Google Scholar
                                                </a>
                                            )}
                                            
                                            <Link 
                                                to={`/speakers?role=Invited Speakers`}
                                                className="mt-4 font-bold text-[#923330] hover:underline"
                                                onClick={() => window.scrollTo(0, 0)}
                                            >
                                                View Details
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
                
                <div className="flex flex-col items-center justify-center mt-12">
                    <Link 
                        to="/speakers?role=Keynote Speakers"
                        className="bg-[#923330] text-white px-8 py-3 rounded-full font-bold hover:bg-[#7d1717] transition-colors"
                        onClick={() => window.scrollTo(0, 0)}
                    >
                        See All Speakers
                    </Link>
                    <div className="w-24 h-1 mt-10 bg-[#923330] rounded-full opacity-30"></div>
                </div>
            </div>
        </div>
    );
};

export default Speakers;
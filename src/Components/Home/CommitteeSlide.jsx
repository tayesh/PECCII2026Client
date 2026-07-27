import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import PeopleSlider from './Griddddd';


const GridSwiper = ({ organizers }) => {
    const swiperSettings = {
        spaceBetween: 20,
        slidesPerView: 1,
        slidesPerGroup: 1,
        breakpoints: {
            640: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 },
        },
        autoplay: { delay: 4000, disableOnInteraction: false },
        navigation: true,
        modules: [Autoplay, Navigation],
    };

    // Create groups of 12 items (3 rows of 4)
    const groups = [];
    const groupSize = 12;
    for (let i = 0; i < organizers.length; i += groupSize) {
        groups.push(organizers.slice(i, i + groupSize));
    }

    return (
        <Swiper {...swiperSettings} className="modern-grid-swiper">
            {groups.map((group, groupIndex) => (
                <SwiperSlide key={groupIndex}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
                        {group.map((member, index) => (
                            <div
                                key={index}
                                className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-white border border-gray-100"
                            >
                                {/* Card */}
                                <div className="h-80 flex flex-col">
                                    {/* Image container */}
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={member?.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        {/* Gradient overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 flex-grow flex flex-col justify-center text-center">
                                        <h4 className="text-lg font-bold text-gray-800 mb-2">
                                            {member.name}
                                        </h4>
                                        <p className="text-sm text-gray-600 mb-3">{member.position}</p>

                                        {/* Animated dots */}
                                        <div className="flex justify-center space-x-1">
                                            {[1, 2, 3].map((dot) => (
                                                <div
                                                    key={dot}
                                                    className="w-2 h-2 bg-gray-300 rounded-full transition-all duration-300 group-hover:bg-blue-500 group-hover:scale-125"
                                                    style={{ transitionDelay: `${dot * 100}ms` }}
                                                ></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Corner accents */}
                                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                        ))}
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

const CommitteeSlide = () => {
    const [conferenceOrganizers, setConferenceOrganizers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/committees.json')
            .then(res => res.json())
            .then(data => {
                // Flatten all members from all roles into a single list for the slider
                const allMembers = data.flatMap(roleGroup => roleGroup.members);
                setConferenceOrganizers(allMembers);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching committees for slide:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="text-center py-20 text-2xl font-semibold text-white bg-[#923330]">Loading Committee Members...</div>;
    }

    return (
        <div className=" mx-auto bg-[#923330] dark:bg-[#9233308d] py-12">
            <h2 className="text-5xl font-bold text-center mb-12 tinos-bold text-white">
                Conference Committee
            </h2>

            <PeopleSlider items={conferenceOrganizers}></PeopleSlider>
        </div>
    );
};

export default CommitteeSlide;

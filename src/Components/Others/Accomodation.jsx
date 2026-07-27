import React from 'react';

const resorts = [
    {
        name: "Rupkotha Eco Resort",
        address: "Banglabazar Road, Pabna",
        images: [
            "https://i.ibb.co/dTNjQsD/rupkotha-eco-resort-2.jpg",
            "https://i.ibb.co/0RLxT6Kn/rupkotha-eco-resort.jpg",
            "https://i.ibb.co/kCVhfcm/rupkotha-eco-resort-1.jpg"
        ],
        facebook: "https://www.facebook.com/rupkothaecoresort",
        mapEmbed: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29156.668590095425!2d89.24195650000001!3d24.010477899999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fe9b8ec39ef3e1%3A0x5bed25ec4ecde582!2sRupkotha%20Eco%20Resort!5e0!3m2!1sen!2sbd!4v1747129008609!5m2!1sen!2sbd" width="100%" height="300" style="border:0;" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>`
    },
    {
        name: "Ratnodweep Resort",
        address: "Dhaka - Pabna Hwy, Pabna",
        images: [
            "https://i.ibb.co/L2jZp8g/front01.jpg",
            "https://i.ibb.co/XZHsZ7m8/executive01.jpg",
            "https://i.ibb.co/jPVBXcTP/obak03.jpg"
        ],
        website: "https://ratnodweepresort.com/",
        mapEmbed: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29156.668590095425!2d89.24195650000001!3d24.010477899999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fe845c334a0969%3A0x8e8ea78a11c25063!2sRatnodweep%20Resort!5e0!3m2!1sen!2sbd!4v1747129118210!5m2!1sen!2sbd" width="100%" height="300" style="border:0;" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>`
    },
    {
        name: "Grand River View Hotel",
        address: "232, Rajshahi",
        images: [
            "https://i.ibb.co/xq8dFX0T/Album-Cover-82-E4-A8-ECAC-EC74066950.jpg",
            "https://i.ibb.co/tpv7DtBy/254610576-866700277377354-2213670717236503422-n.webp",
            "https://i.ibb.co/Kjb4DTr7/unnamed.webp"
        ],
        website: "https://grandriverviewbd.com/",
        mapEmbed: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3634.362107608523!2d88.57686177481105!3d24.36870356475978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fbefa02ce14869%3A0x9fc891b4789cac27!2sGrand%20River%20View%20Hotel!5e0!3m2!1sen!2sbd!4v1747129282131!5m2!1sen!2sbd" width="100%" height="300" style="border:0;" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>`
    },
    {
        name: "Aronno Resort",
        address: "Shaheed A.H.M. Kamaruzzaman Central Park, Rajshahi",
        images: [
            "https://i.ibb.co/TxP3py16/1-1473x1536.jpg",
            "https://i.ibb.co/GQWvDfY8/1203-a.jpg",
            "https://i.ibb.co/YBCSVW6P/1305-s.jpg"
        ],
        website: "https://www.aronnoresort.com/",
        mapEmbed: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3634.374559985753!2d88.56917717481105!3d24.368270164776753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fbefdce8154b2f%3A0xc5944ab7b69b0870!2sAronno%20Resort!5e0!3m2!1sen!2sbd!4v1747129434138!5m2!1sen!2sbd" width="100%" height="300" style="border:0;" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>`
    }
];

const Acommodation = () => {
    return (
        <div className="lg:px-32 px-4 space-y-10 py-10">
            {/* Authority Support Section */}
            <div className="bg-[#fdf2f2] border-l-8 border-[#923330] p-6 rounded-lg shadow-md mb-10">
                <h2 className="text-3xl font-bold text-[#923330] mb-4">Accommodation Support</h2>
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                    The conference authority provides support for organizing your stay during the event. 
                    If you require assistance or have specific requirements for accommodation, please fill out 
                    the form below. Our team will get back to you with the best available options.
                </p>
                <a
                    href="https://docs.google.com/forms/u/0/d/1K0pEiCDhjTjwTV0kJB-KpjMYGsdWvulgtcO7oLECgJw/viewform?usp=sharing_eip&ts=6a0d73ed&edit_requested=true" // Replace with actual Google Form link later
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#923330] hover:bg-[#3c0a08] text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Accommodation Request Form
                </a>

                {/* Contact Cards for Hotel Managers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="bg-white p-5 rounded-xl border border-red-100 shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
                        <div className="bg-[#923330] text-white p-3 rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-[#923330] text-lg">Shilton Manager</h3>
                            <p className="text-gray-600 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                +880 1712-433249
                            </p>
                        </div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-red-100 shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
                        <div className="bg-[#923330] text-white p-3 rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-[#923330] text-lg">Chayanir Manager</h3>
                            <p className="text-gray-600 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                02588845390
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <h2 className='text-4xl font-bold my-4 text-[#923330]'>Nearby Accomodations</h2>
            {resorts.map((resort, index1) => (
                <div key={index1} className={`border-r-8 border-[#923330] rounded-tl-2xl rounded-bl-2xl shadow-[5px_5px_10px] shadow-slate-600  lg:p-5 p-3 my-5  lg:grid lg:grid-cols-3 lg:gap-5`}>
                    {/* Resort Images */}
                    <div className="grid grid-cols-2 grid-rows-2 gap-2 rounded-3xl h-[300px] sm:h-[400px] lg:h-full col-span-2 order-1 lg:order-none">
                        {resort.images.map((item, index) => (
                            <img
                                key={index}
                                className={`object-cover object-center w-full h-full rounded-xl ${index === 0 ? "row-span-2" : ""}`}
                                src={item}
                                alt={`resort-img-${index}`}
                            />
                        ))}
                    </div>

                    {/* Resort Info and Links */}
                    <div className="flex flex-col justify-between gap-5 lg:pt-0 pt-2 order-2 lg:order-none">
                        <div className="lg:space-y-5 space-y-2 flex flex-col items-end">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl">{resort.name}</h2>
                            <p className="text-lg text-end sm:text-xl">{resort.address}</p>
                            {resort.website && (
                                <a
                                    href={resort.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-[#923330] text-white text-lg px-4 py-2 inline-block"
                                >
                                    Visit Website
                                </a>
                            )}
                            {resort.facebook && (
                                <a
                                    href={resort.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-[#923330] text-white text-lg px-4 py-2 inline-block"
                                >
                                    Visit Facebook Page
                                </a>
                            )}
                        </div>

                        {/* Map Embed */}
                        <div
                            className="w-full h-[250px] sm:h-[300px] overflow-hidden rounded-xl"
                            dangerouslySetInnerHTML={{ __html: resort.mapEmbed }}
                        />
                    </div>
                </div>

            ))}
        </div>
    );
};

export default Acommodation;

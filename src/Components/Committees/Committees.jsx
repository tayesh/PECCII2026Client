import { useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const MemberCard = ({ member }) => {
    const [imgLoading, setImgLoading] = useState(true);

    return (
        <div className='h-full bg-[#923330] rounded-lg'>
            <div className="relative h-[60vh] rounded-lg overflow-hidden border-b-4 border-white shadow-xl group">
                {/* Loading State Overlay */}
                {imgLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#923330]"></div>
                    </div>
                )}
                
                {/* Image */}
                <img
                    className={`w-full h-full object-cover rounded-t-lg transition-opacity duration-300 ${imgLoading ? 'opacity-0' : 'opacity-100'}`}
                    src={member.image}
                    alt={member.name}
                    onLoad={() => setImgLoading(false)}
                    onError={() => setImgLoading(false)} // Stop loading if error
                />

                {/* Hover Description */}
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#923330d5] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out rounded-b-lg">
                    <div className="h-full p-4 flex flex-col justify-center text-white text-center">
                        <p className="text-base md:text-lg">{member.position}</p>
                    </div>
                </div>
                <div className='absolute text-3xl z-50 bottom-5 right-5 text-red-900 hover:text-white border-4 border-red-900 hover:border-white rounded-full px-[15px] cursor-pointer'>i</div>
            </div>
            <h2 className="text-xl my-[1vw] md:text-2xl lg:text-[1.5vw] text-white font-bold text-center p-2">{member.name}</h2>
        </div>
    );
};

const Committees = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const selectedRole = queryParams.get('role');
    const [conferenceOrganizers, setConferenceOrganizers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/committees.json')
            .then(res => res.json())
            .then(data => {
                setConferenceOrganizers(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching committees:', err);
                setLoading(false);
            });
    }, []);

    const getFilteredOrganizers = () => {
        if (!selectedRole) return conferenceOrganizers;

        switch (selectedRole) {
            case 'Organizing Committee':
                return [
                    'Chief Patron',
                    'Patron(s)',
                    'Organizing Chair',
                    'Organizing Co-Chair(s)',
                    'Organizing Secretary',
                ].map(role => conferenceOrganizers.find(item => item.role === role)).filter(Boolean);

            case 'Publication Committee':
                return [
                    'Publication Chair(s)',
                    'Publication Secretary',
                    'Publication Member(s)',
                ].map(role => conferenceOrganizers.find(item => item.role === role)).filter(Boolean);
            case 'Finance & Sponsorship Committee':
                return [
                    'Finance & Sponsorship Chair',
                    'Finance & Sponsorship Secretary',
                    'Finance & Sponsorship Member(s)',
                ].map(role => conferenceOrganizers.find(item => item.role === role)).filter(Boolean);
            case 'Design & Publicity Committee':
                return [
                    'Design & Publicity Committee Chair',
                    'Design & Publicity Committee Secretary',
                    'Design & Publicity Committee Member(s)',
                ].map(role => conferenceOrganizers.find(item => item.role === role)).filter(Boolean);
            case 'Food & Accommodation Committee':
                return [
                    'Food & Accommodation Committee Chair',
                    'Food & Accommodation Committee Secretary',
                    'Food & Accommodation Committee Member(s)'
                ].map(role => conferenceOrganizers.find(item => item.role === role)).filter(Boolean);

            case 'Advisory Committee':
                return [
                    'International Advisory Committee',
                    'National Advisory Committee'
                ].map(role => conferenceOrganizers.find(item => item.role === role)).filter(Boolean);

            case 'Technical Program Committee':
                return [
                    'Technical Program Chair',
                    'Technical Program Co-Chair(s)',
                    'Technical Program Secretary(s)',
                    'Member(s)'
                ].map(role => conferenceOrganizers.find(item => item.role === role)).filter(Boolean);

            default:
                // For individual roles not in groups
                return conferenceOrganizers.filter(item => item.role === selectedRole);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location]);

    if (loading) {
        return <div className="text-center py-20 text-2xl font-semibold text-[#923330]">Loading Committees...</div>;
    }

    const filteredOrganizers = getFilteredOrganizers();

    return (
        <div key={location.search} className="px-4 md:px-24 py-10">
            {filteredOrganizers.map((item, index) => (
                <div key={index} className="mb-20">
                    <h2 className="text-2xl md:text-3xl font-semibold text-[#923330] pb-5 mb-5 border-b-2 border-[#923330]">
                        {item.role}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                        {item.members.map((member, memberIndex) => (
                            <MemberCard key={memberIndex} member={member} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Committees;
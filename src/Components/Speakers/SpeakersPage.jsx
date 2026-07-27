import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import KeynoteSpeakers from './KeynoteSpeakers';
import InvitedSpeakers from './InvitedSpeakers';
import WorkshopSpeakers from './WorkshopSpeakers';

const SpeakersPage = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const role = queryParams.get('role');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [role]);

    const renderContent = () => {
        switch (role) {
            case 'Keynote Speakers':
                return <KeynoteSpeakers />;
            case 'Invited Speakers':
                return <InvitedSpeakers />;
            case 'Workshop Speakers':
                return <WorkshopSpeakers />;
            default:
                return <KeynoteSpeakers />;
        }
    };

    return (
        <div className="min-h-screen bg-transparent">
            {renderContent()}
        </div>
    );
};

export default SpeakersPage;

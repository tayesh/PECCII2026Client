import React from 'react';
import { speakerData } from './speakerData';
import SpeakerCard from './SpeakerCard';

const KeynoteSpeakers = () => {
    return (
        <div className="py-12">
            <h2 className="text-4xl font-bold text-center text-[#923330] mb-12">
                Keynote Speakers
            </h2>
            <div className="container mx-auto lg:px-32 px-5">
                <div className="grid grid-cols-1 gap-12">
                    {speakerData.keynote.map((speaker) => (
                        <SpeakerCard key={speaker.id} speaker={speaker} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default KeynoteSpeakers;


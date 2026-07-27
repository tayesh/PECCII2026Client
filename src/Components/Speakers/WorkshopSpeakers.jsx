import React from 'react';
import { speakerData } from './speakerData';
import SpeakerCard from './SpeakerCard';

const WorkshopSpeakers = () => {
    return (
        <div className="py-12">
            <h2 className="text-4xl font-bold text-center text-[#923330] mb-12">
                Workshop Speakers
            </h2>
            <div className="container mx-auto lg:px-32 px-5">
                {speakerData.workshop.length > 0 ? (
                    <div className="grid grid-cols-1 gap-12">
                        {speakerData.workshop.map((speaker) => (
                            <SpeakerCard key={speaker.id} speaker={speaker} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-5xl bg-[#923330] text-white py-4 px-8 inline-block rounded">Will be announced soon</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WorkshopSpeakers;

import React from 'react';

const RequirementCard = ({ icon: Icon, text }) => (
    <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="p-2 bg-[#923330]/10 text-[#923330] rounded-lg">
            <Icon size={20} />
        </div>
        <p className="text-sm font-medium text-gray-700 leading-snug">{text}</p>
    </div>
);

export default RequirementCard;

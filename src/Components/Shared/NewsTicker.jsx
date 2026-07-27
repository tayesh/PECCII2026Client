import React from 'react';
import { motion } from 'framer-motion';

const NewsTicker = () => {
  const newsItems = [
    "🏠 Accommodation support is now available! Participants can submit requests via the form on the Accommodations page.",
    `📢 The Technical Program Schedule for PECCII 2026 is now available. Authors and participants can access the complete guide under the 'Authors' section.`,
    "The IEEE Bangladesh Section has officially approved the MoU for PECCII 2026.",
    "The notification date for paper acceptance/rejection for PECCII 2026 has been rescheduled to 07 May 2026",
    "⚠️ Deadlines Update: Registration closes May 24 | Final Camera-Ready Paper Submission postponed to May 24.",
    "The IEEE Bangladesh Section has officially approved the MoU for PECCII 2026.",
    "🏠 Accommodation support is now available! Participants can submit requests via the form on the Accommodations page.",
`📢 The Technical Program Schedule for PECCII 2026 is now available. Authors and participants can access the complete guide under the 'Authors' section.`,
    "The notification date for paper acceptance/rejection for PECCII 2026 has been rescheduled to 07 May 2026",
    "⚠️ Deadlines Update: Registration closes May 24 | Final Camera-Ready Paper Submission postponed to May 24.",
    "The IEEE Bangladesh Section has officially approved the MoU for PECCII 2026.",
    "🏠 Accommodation support is now available! Participants can submit requests via the form on the Accommodations page.",
`📢 The Technical Program Schedule for PECCII 2026 is now available. Authors and participants can access the complete guide under the 'Authors' section.`,
    "The notification date for paper acceptance/rejection for PECCII 2026 has been rescheduled to 07 May 2026",
    "⚠️ Deadlines Update: Registration closes May 24 | Final Camera-Ready Paper Submission postponed to May 24.",
    "🏠 Accommodation support is now available! Participants can submit requests via the form on the Accommodations page.",



  ];

  // Helper to render the news list
  const renderNewsList = () => (
    newsItems.map((item, index) => (
      <div key={index} className="flex items-center">
        {/* Play with 'px-8' below to change spacing between news items */}
        <span className="text-white font-medium text-sm whitespace-nowrap px-10">
          {item}
        </span>
        <span className="text-[#923330] font-bold text-lg">•</span>
      </div>
    ))
  );

  return (
    <div className="bg-[#3c0a08] py-2 overflow-hidden border-b border-[#923330] flex items-center shadow-inner">
      {/* Label/Header */}
      <div className="bg-[#923330] px-4 py-1 z-[101] shadow-lg relative">
        <span className="text-white font-bold text-sm uppercase tracking-widest whitespace-nowrap">
          Latest Updates
        </span>
        {/* Decorative triangle arrow */}
        <div className="absolute top-0 -right-4 w-0 h-0 border-t-[32px] border-t-[#923330] border-r-[16px] border-r-transparent"></div>
      </div>

      {/* Scrolling Container */}
      <div className="flex-1 overflow-hidden relative flex items-center h-8">
        <motion.div
          className="flex items-center"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 70, // Adjust speed here (higher is slower)
              ease: "linear",
            },
          }}
        >
          {/* We render the list twice for a truly infinite loop */}
          <div className="flex items-center">
            {renderNewsList()}
          </div>
          <div className="flex items-center">
            {renderNewsList()}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NewsTicker;

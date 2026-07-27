import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const Tracks = () => {
  // Track data
  const tracks = [
    {
      title: "Advanced Electronics, VLSI, and Embedded Systems ",
      items: [
        "Nanoelectronics and Nanotechnology",
        "Nanophotonics and Plasmonics",
        "Optoelectronic Devices ",
        "Semiconductor Devices, Materials, and Processing",
        "Sensor Technologies and Applications",
        "VLSI and Embedded System Design"

      ]
    },
    {
      title: "Artificial Intelligence and Robotics",
      items: [
        "Biomedical Engineering and Bioinformatics",
        "Machine Learning",
        "Neural Networks and Fuzzy Logic",
        "Pattern Recognition, and Computer Vision",
        "Remote Sensing and Satellite Image Processing",
        "Robotics, Drones and Mechatronics",
        "Signal, Image and Video Processing",
      ]
    },
    {
      title: "Communication Technologies",
      items: [
        "Antenna and Propagation Systems",
        "Communication Systems and Internet of Things (IoT)",
        "Green Communication Systems",
        "Microwave and Radio Frequency Communications",
        "Optical Communication ",
        "Satellite and Space Communication Technologies ",
        "Wireless and Mobile Communications: 5G, 6G, and Beyond",
      ]
    },
    {
      title: "Networks and Security",
      items: [
        "Cloud and Edge Computing",
        "Computer Networks and Cyber Security ",
        "Cryptography and Blockchain Applications",
        "Network Architecture and Protocols",
        "Optical Networks and Systems",
        "Sensor Networks",
        "VPNs, Firewalls, and Access Control Mechanisms ",
      ]
    },
    {
      title: "Power and Energy Systems",
      items: [
        "Distributed Power Generation",
        "Electrical Machines and Drives",
        "Energy Storage and Conversion",
        "High Voltage Engineering",
        "Photovoltaic Systems",
        "Power Systems and Smart Grid",
        "Power Transmission and Distribution",
        

      ]
    },
    {
      title: "Smart Technologies in Infrastructure",
      items: [
        "Intelligent Communication and Data Networks for Smart Infrastructure",
        "Infrastructure Planning and Digital Transformation",
        "Intelligent Transformation Systems",
        "Smart Cities and Urban Infrastructure",
        "Smart Construction and Structural Health Monitoring",
        "Sustainable and Green Infrastructure",

      ]
    },
    
  ];

  const [selectedTrack, setSelectedTrack] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [hoveredTrack, setHoveredTrack] = useState(null);

  // Auto-rotate tracks every 5 seconds
  useEffect(() => {
    if (!autoRotate) return;

    const interval = setInterval(() => {
      setSelectedTrack((prev) => (prev + 1) % tracks.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [autoRotate, tracks.length]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
    hover: {
      y: -3,
      backgroundColor: "rgba(146, 51, 48, 0.05)",
    },
  };

  const trackItemVariants = {
    hidden: { opacity: 0, x: -10 },
    show: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.03,
      },
    }),
  };

  const handleTrackClick = (index) => {
    setSelectedTrack(index);
    setAutoRotate(false);
    setTimeout(() => setAutoRotate(true), 10000); // Re-enable auto-rotate after 15 seconds
  };

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b  from-[#923330] via-[#923330ad] dark:from-[#9233308d] to to-gray-50/0 dark:to-gray-50/0  ">
      <div className="max-w-7xl mx-auto">
        {/* Title with animation */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center tinos-bold mb-8 text-slate-50 dark:text-[#e7534e] "
        >
          Conference Tracks
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-md md:text-lg mx-4 md:mx-16 text-center mb-12 text-slate-100 dark:text-gray-50"
        >
          PECCII 2026 invites papers from all areas of Power, Electronics, Communications, Computing, and Intelligent Infrastructure. Topics of interest include, but are not limited to:
        </motion.p>

        {/* Two-column layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mx-4 md:mx-8"
        >
          {/* Left column - Track titles */}
          <motion.div className="space-y-3">
            {tracks.map((track, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                onClick={() => handleTrackClick(index)}

                className={`cursor-pointer p-4 rounded-lg transition-all duration-300 ${selectedTrack === index
                  ? "bg-[#923330] text-white shadow-md"
                  : " text-[#923330] bg-white"
                  }`}
              >
                <h3 className={`text-lg font-semibold `}>
                  {index + 1}. {track.title}
                </h3>
              </motion.div>
            ))}
          </motion.div>

          {/* Right column - Selected track items */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-b from-[#923330] to-[#4b2c2b] border-t-4 border-red-500 rounded-lg p-6 border border-[#923330]/20 h-full shadow-sm relative"
          >
            {/* Top accent border */}
            {/* <div className="my-2 flex items-center justify-end">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>Auto-rotate: {autoRotate ? "On" : "Off"}</span>
                <div
                  className={`w-12 h-6 rounded-full p-1 cursor-pointer ${autoRotate ? 'bg-[#923330]' : 'bg-gray-300'}`}
                  onClick={() => setAutoRotate(!autoRotate)}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${autoRotate ? 'translate-x-6' : 'translate-x-0'}`}
                  />
                </div>
              </div>
            </div> */}

            <h3 className="text-2xl font-bold tinos-bold text-white mb-4">
              {selectedTrack + 1}. {tracks[selectedTrack].title}
            </h3>

            {/* List items */}
            <ul className="space-y-3">
              {tracks[selectedTrack].items.map((item, i) => (
                <motion.li
                  key={i}
                  custom={i}
                  variants={trackItemVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="flex items-start group"
                >
                  <svg
                    className="flex-shrink-0 h-5 w-5 text-[#e16662] mt-0.5 mr-3 group-hover:scale-110 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-slate-50 text-xl group-hover:text-[#923330] transition-colors">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>

            {/* Auto-rotate indicator */}

          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Tracks;
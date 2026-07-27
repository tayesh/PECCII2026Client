import { motion } from "framer-motion";

const Scopes = () => {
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
      boxShadow: "0 4px 6px -1px rgba(146, 51, 48, 0.1), 0 2px 4px -1px rgba(146, 51, 48, 0.06)",
    },
  };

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


  return (
    <div className="py-16 px-4   lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title with animation */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl tinos-bold font-bold text-center lg:mb-16 mb-5 text-[#923330]"
        >
          Conference Tracks
        </motion.h2>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-md md:text-lg mx-16 font-bold text-center lg:mb-16 mb-10 text-[#923330]"
        >
          PECCII 2026 invites papers from all areas of Power, Electronics, Communications, Computing, and Intelligent Infrastructure. Topics of interest include, but are not limited to:
        </motion.h2>

        {/* Tracks grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 lg:mx-16"
        >
          {tracks.map((track, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover="hover"
              className="group"
            >
              {/* Track card */}
              <motion.div
                className="h-full bg-white dark:bg-gray-50/50 rounded-lg p-6 border border-[#923330]/20 hover:border-[#923330]/40 transition-colors duration-300"
              >
                {/* Top accent border */}
                <div className="absolute top-0 left-0 w-full h-1 bg-[#923330]/30 rounded-t-lg"></div>

                <h3 className="text-2xl font-bold text-[#923330] mb-4 relative">
                  {index + 1}. {track.title}
                </h3>

                {/* List items */}
                <ul className="space-y-2">
                  {track.items.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      viewport={{ once: true }}
                      className="flex items-start"
                    >
                      <svg
                        className="flex-shrink-0 h-5 w-5 text-[#923330] mt-0.5 mr-2"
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
                      <span className="text-gray-700">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Scopes;
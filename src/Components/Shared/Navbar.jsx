import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  /* ---------------- effects ---------------- */

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let timer;
    if (openDropdown !== null) {
      timer = setTimeout(() => {
        setOpenDropdown(null);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [openDropdown]);

  /* ---------------- nav data ---------------- */

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Scopes', path: '/scopes' },
    { name: 'Call for Paper', path: '/call-for-paper' },
    {
      name: 'Speakers',
      subItems: [
        'Keynote Speakers',
        'Invited Speakers',
        'Workshop Speakers'
      ].map(r => ({
        name: r,
        path: `/speakers?role=${encodeURIComponent(r)}`
      }))
    },
    {
      name: 'Committees',
      subItems: [
        'Organizing Committee',
        'Advisory Committee',
        'Technical Program Committee',
        'Publication Committee',
        'Finance & Sponsorship Committee',
        'Design & Publicity Committee',
        'Food & Accommodation Committee',
      ].map(r => ({
        name: r,
        path: `/committees?role=${encodeURIComponent(r)}`
      }))
    },
    { name: 'Registration',
      subItems: [
        { name: 'Registration Info', path: '/registration' },
        { name: 'Registration Form', path: '/peregistration-formccii26' }
      ]
     },
    {
      name: 'Authors',
      subItems: [
        { name: 'Important Dates', path: '/submission-important-dates' },
        { name: 'Download Template', path: '/download-template' },
        { name: 'Paper Submission Guidelines', path: '/paper-submission-guidelines' },
        { name: 'Camera Ready Submission Guidelines', path: '/camera-submission-guidelines' },
        { name: 'Presentation Guidelines', path: '/presentation-guidelines' },
        { name: 'Program Schedule', path: '/schedule' },
        { name: 'Conferenece Flyers', path: '/cFlyers' }
      ]
    },
    { name: 'Contact', path: '/contact' },
    {
      name: 'Others',
      subItems: [
        { name: 'Accomodation', path: '/accomodation' },
        { name: 'Tourists Attraction', path: '/tourists-attraction' }
      ]
    }
  ];

  /* ---------------- helpers ---------------- */

  const isQueryActive = path =>
    location.pathname + location.search === path;

  /* ---------------- animations ---------------- */

  const navbarVariants = {
    scrolled: {
      backgroundColor: 'rgba(255,255,255,1)',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    },
    top: {
      backgroundColor: 'rgba(255,255,255,0)',
      boxShadow: 'none'
    }
  };

  /* ---------------- render ---------------- */

  return (
    <>
      <motion.div
        className="sticky top-0 z-[100] bg-white"
        variants={navbarVariants}
        animate={isScrolled ? 'scrolled' : 'top'}
        transition={{ duration: 0.3 }}
      >
        <div className="bg-gradient-to-l from-[#923330] via-[#c25957] to-[#911814]">
          <div className="container mx-auto">
            <div className="flex lg:justify-center lg:px-16">

              {/* ---------------- desktop ---------------- */}
              <div className="hidden lg:flex">
                <ul className="menu menu-horizontal px-1 text-[1vw] flex items-center gap-5">
                  {navItems.map((item, i) => (
                    <motion.li key={i} whileHover={{ scale: 1.05 }}>
                      {item.subItems ? (
                        <details open={openDropdown === i}>
                          <summary
                            className="font-semibold text-white hover:text-[#3c0a08]"
                            onClick={(e) => {
                              e.preventDefault();
                              setOpenDropdown(openDropdown === i ? null : i);
                            }}
                          >
                            {item.name}
                          </summary>
                          <ul className="bg-base-100 p-2 shadow-lg whitespace-nowrap min-w-max">

                            {item.subItems.map((sub, j) => (
                              <motion.li key={j} whileHover={{ scale: 1.02 }}>
                                <Link
                                  to={sub.path}
                                  className={`block px-4 py-2 hover:bg-[#923330] hover:text-white ${isQueryActive(sub.path)
                                    ? 'bg-[#923330] text-white'
                                    : ''
                                    }`}
                                  onClick={() => {
                                    setOpenDropdown(null);
                                    window.scrollTo(0, 0);
                                  }}
                                >
                                  {sub.name}
                                </Link>
                              </motion.li>
                            ))}
                          </ul>
                        </details>
                      ) : (
                        <NavLink
                          to={item.path}
                          onClick={() => {
                            setOpenDropdown(null);
                            window.scrollTo(0, 0);
                          }}
                          className={({ isActive }) =>
                            `font-semibold text-white hover:text-[#3c0a08] ${isActive ? 'border-white border-b-2' : ''
                            }`
                          }
                        >
                          {item.name}
                        </NavLink>
                      )}
                    </motion.li>
                  ))}
                </ul>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn rounded-full border-2 border-white mt-1 font-medium text-white bg-[#681e1c] hover:bg-[#3c0a08] transition-colors"
                >
                  Submit Paper
                </button>

              </div>

              {/* ---------------- mobile ---------------- */}
              <div className="lg:hidden w-full p-2 flex justify-between">
                <button
                  onClick={() => setIsMenuOpen(p => !p)}
                  className="btn btn-ghost text-2xl "
                >
                  ☰
                </button>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn font-medium border-2 border-white text-white bg-[#681e1c] hover:bg-[#3c0a08] transition-colors"
                >
                  Submit Paper
                </button>

              </div>

              {/* ---------------- mobile menu ---------------- */}
              <AnimatePresence>
                {isMenuOpen && (
                  <motion.div
                    className="absolute overflow-y-scroll top-full left-0 right-0 bg-white shadow-lg lg:hidden"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <ul className="menu p-4">
                      {navItems.map((item, i) => (
                        <li key={i}>
                          {item.subItems ? (
                            <details closed>
                              <summary className="text-[#923330] font-semibold">
                                {item.name}
                              </summary>
                              <ul className="pl-4">
                                {item.subItems.map((sub, j) => (
                                  <li key={j}>
                                    <Link
                                      to={sub.path}
                                      className="block py-2 text-[#923330] hover:bg-[#923330] hover:text-white rounded"
                                      onClick={() => window.scrollTo(0, 0)}
                                    >
                                      {sub.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </details>
                          ) : (
                            <Link
                              to={item.path}
                              className="block py-2 text-[#923330] font-semibold hover:bg-[#923330] hover:text-white rounded"
                              onClick={() => window.scrollTo(0, 0)}
                            >
                              {item.name}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </div>
      </motion.div>

      {/* ---------------- Deadline Modal ---------------- */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border-t-8 border-[#923330]"
            >
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#923330]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                
                <h3 className="text-2xl font-bold text-[#3c0a08] mb-4">
                  Submission Deadline Passed
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-8">
                  We appreciate your interest in <strong>PECCII 2026</strong>. 
                  Unfortunately, the paper submission deadline has now expired. 
                  We sincerely hope to see you at the conference as a participant!
                </p>
                
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-full py-3 px-6 bg-[#923330] hover:bg-[#3c0a08] text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                >
                  Close
                </button>
              </div>
              
              <div className="bg-gray-50 px-8 py-4 text-xs text-center text-gray-500 border-t border-gray-100">
                For any queries, please visit our Contact page.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

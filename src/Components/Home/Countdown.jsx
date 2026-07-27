import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Countdown = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const conferenceDate = new Date('June 17, 2026 00:00:00').getTime();
            const now = new Date().getTime();
            const difference = conferenceDate - now;

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000)
                });
            }
        };

        const timer = setInterval(calculateTimeLeft, 1000);
        calculateTimeLeft(); // Initial calculation

        return () => clearInterval(timer);
    }, []);

    // Animation variants
    const countdownItemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                type: "spring",
                stiffness: 100
            }
        })
    };

    return (
        <div className="px-4 sm:px-6  lg:px-8 text-[#923330]">
            <div className="lg:w-[50vw] w-[70vw] mx-auto text-center">
                <div className="grid grid-cols-4 lg:gap-4 gap-1  mx-auto">
                    {Object.entries(timeLeft).map(([unit, value], index) => (
                        <div className='flex justify-center bungee items-center'>
                            <motion.div
                                key={unit}
                                custom={index}
                                initial="hidden"
                                animate="visible"
                                variants={countdownItemVariants}
                                className="relative flex justify-center items-center 
        bg-gradient-to-b from-[#923330] to-[#9e5553ec]
        text-white rounded-lg w-[90%] lg:h-[9vw] h-[12vw]
        overflow-hidden"
                            >
                                {/* Particle border effect */}
                                <div className="absolute inset-0 rounded-lg">
                                    {/* Moving dots border */}
                                    <div className="absolute inset-0 rounded-lg border-2 border-transparent">
                                        <div className="absolute top-0 left-0 w-full lg:h-[2px] h-[1px] bg-gradient-to-r from-transparent via-white to-transparent animate-[dotMoveTop_2s_linear_infinite]"></div>
                                        <div className="absolute top-0 right-0 lg:w-[2px] w-[1px] h-full bg-gradient-to-b from-transparent via-white to-transparent animate-[dotMoveRight_2s_linear_infinite_0.5s]"></div>
                                        <div className="absolute bottom-0 left-0 w-full lg:h-[2px] h-[1px] bg-gradient-to-r from-transparent via-white to-transparent animate-[dotMoveBottom_2s_linear_infinite_1s]"></div>
                                        <div className="absolute top-0 left-0 lg:w-[2px] w-[1px] h-full bg-gradient-to-b from-transparent via-white to-transparent animate-[dotMoveLeft_2s_linear_infinite_1.5s]"></div>
                                    </div>

                                    {/* Corner accents */}
                                    <div className="absolute lg:rounded-sm top-1 left-1 w-4 h-4 border-t-2 border-l-2 border-white/80 animate-pulse"></div>
                                    <div className="absolute lg:rounded-sm top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-white/80 animate-pulse"></div>
                                    <div className="absolute lg:rounded-sm bottom-1 left-1 w-4 h-4 border-b-2 border-l-2 border-white/80 animate-pulse"></div>
                                    <div className="absolute lg:rounded-sm bottom-1 right-1 w-4 h-4 border-b-2 border-r-2 border-white/80 animate-pulse"></div>
                                </div>

                                <div className="relative z-10">
                                    <div className="lg:text-[2.3vw] text-[2.8vw] font-bold mb-1 text-white">
                                        {value.toString().padStart(2, '0')}
                                    </div>
                                    <div className="lg:text-[1vw] text-[1.7vw]  uppercase text-center lg:tracking-wider text-white/80">
                                        {unit}
                                    </div>
                                </div>
                            </motion.div>

                        </div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="mt-[2vw] lg:text-[1.3vw] text-[2.9vw] font-medium text-[#923330]"
                >
                    {timeLeft.days <= 0 &&
                        timeLeft.hours <= 0 &&
                        timeLeft.minutes <= 0 &&
                        timeLeft.seconds <= 0 ? (
                        "The conference has begun!"
                    ) : (
                        <span className="inline-block  px-8 py-[0.8] bg-gradient-to-r from-[#923330]/0 via-[#923330]/10 to-[#923330]/0 border-b-2 border-t-2 border-[#923330]/20">
                            We look forward to seeing you there!
                        </span>
                    )}
                </motion.div>
            </div>
        </div>

    );
};

export default Countdown;
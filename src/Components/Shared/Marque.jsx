import React, { useState, useEffect, useRef } from 'react';
import { FaPaperPlane, FaUserCheck, FaRegNewspaper, FaCalendarAlt, FaExclamationTriangle, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Marquee = () => {
    const [currentIndexes, setCurrentIndexes] = useState([0, 0, 0, 0, 0]);
    const [isRandomizing, setIsRandomizing] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(0);
    const columnsRef = useRef([]);
    const carouselRef = useRef(null);

    const dateColumns = [
        {
            icon: <FaPaperPlane className="sm:h-4 sm:w-4 h-4 w-4" />,
            title: "SUBMISSION",
            dates: [
                {
                    value: "MAR 14, 2026",
                    postponedFrom: ["FEB 20, 2026", "MAR 07, 2026"],
                    label: "Submission Closed"
                },
                { value: "DEC 15, 2025" },
                { value: "DEC 01, 2025" },
                { value: "NOV 15, 2025" }
            ],
            color: "#f87171",
            finalIndex: 0
        },
        {
            icon: <FaUserCheck className="sm:h-4 sm:w-4 h-4 w-4" />,
            title: "NOTIFICATION",
            dates: [
                {
                    value: "MAY 07, 2026",
                    postponedFrom: ["APR 15, 2026", "MAY 01, 2026"],

                },
                { value: "FEB 15, 2026" },
                { value: "FEB 01, 2026" },
                { value: "JAN 25, 2026" }
            ],
            color: "#fdba74",
            finalIndex: 0
        },
        {
            icon: <FaExclamationTriangle className="sm:h-4 sm:w-4 h-4 w-4" />,
            title: "REGISTRATION",
            dates: [
                {
                    value: "MAY 24, 2026",
                    postponedFrom: [ "MAY 20, 2026"],
                    label: "Updated"
                },
                { value: "MAR 19, 2026" },
                { value: "MAR 12, 2026" },
                { value: "MAR 05, 2026" }
            ],
            color: "#d8b4fe",
            finalIndex: 0
        },
        {
            icon: <FaRegNewspaper className="sm:h-4 sm:w-4 h-4 w-4" />,
            title: "CAMERA READY",
            dates: [
                {
                    value: "MAY 24, 2026",
                    postponedFrom: ["MAY 20, 2026","MAY 22,2026"],
                    label: "Updated"
                },
                { value: "MAR 05, 2026" },
                { value: "FEB 26, 2026" },
                { value: "FEB 19, 2026" }
            ],
            color: "#93c5fd",
            finalIndex: 0
        },
        {
            icon: <FaCalendarAlt className="sm:h-4 sm:w-4 h-4 w-4" />,
            title: "CONFERENCE",
            dates: [
                { value: "JUNE 17-18, 2026" },
                { value: "APR 22-23, 2026" },
                { value: "APR 15-16, 2026" },
                { value: "APR 08-09, 2026" }
            ],
            color: "#86efac",
            finalIndex: 0
        }
    ];

    // Randomize slides for 2 seconds, then snap to final positions
    useEffect(() => {
        const randomInterval = setInterval(() => {
            setCurrentIndexes(prev =>
                prev.map((_, index) =>
                    Math.floor(Math.random() * dateColumns[index].dates.length)
                )
            );
        }, 120);

        setTimeout(() => {
            setIsRandomizing(false);
            clearInterval(randomInterval);

            dateColumns.forEach((col, index) => {
                setTimeout(() => {
                    setCurrentIndexes(prev => {
                        const newIndexes = [...prev];
                        newIndexes[index] = col.finalIndex;
                        return newIndexes;
                    });
                }, index * 150);
            });
        }, 1000);

        return () => clearInterval(randomInterval);
    }, []);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % dateColumns.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + dateColumns.length) % dateColumns.length);
    };

    useEffect(() => {
        const slideInterval = setInterval(() => {
            nextSlide();
        }, 3000);

        return () => clearInterval(slideInterval);
    }, []);

    return (
        <div className="bg-gradient-to-l lg:from-[#0d2f5e] from-[#305992] lg:via-[#c25957] via-[#c25957] lg:to-[#0d2f5e] to-[#305992] border-b border-[#9a2a2a] overflow-hidden py-2 sm:py-3">


            {/* Desktop: 5-column grid */}
            <div className="hidden sm:grid sm:grid-cols-5 gap-2 px-4 mx-auto max-w-7xl relative z-10">
                {dateColumns.map((column, colIndex) => (
                    <div
                        key={colIndex}
                        className="bg-[#5a1515] border border-[#7a2525] shadow-lg hover:shadow-xl hover:border-[#8a3535] transition-all duration-300 group"
                    >
                        {/* Column Header */}
                        <div
                            className="flex items-center justify-center py-3 px-3 bg-gradient-to-r from-[#04355d98] via-[#e3373799] to-[#04355d9c]"
                        >
                            <span
                                className="mr-2 drop-shadow-lg"
                                style={{ color: column.color }}
                            >
                                {column.icon}
                            </span>
                            <span
                                className="text-sm font-bold uppercase tracking-wider text-white drop-shadow-md whitespace-nowrap"
                            >
                                {column.title}
                            </span>
                        </div>

                        {/* Sliding Dates Container */}
                        <div
                            ref={el => columnsRef.current[colIndex] = el}
                            className="relative h-10 overflow-hidden bg-gradient-to-b from-[#11143d] to-[#5a1515]"
                        >
                            <div
                                className="transition-all duration-300"
                                style={{
                                    transform: `translateY(-${currentIndexes[colIndex] * 100}%)`,
                                    transition: isRandomizing
                                        ? 'transform 120ms cubic-bezier(0.4, 0, 0.6, 1)'
                                        : 'transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1)'
                                }}
                            >
                                {column.dates.map((item, dateIndex) => (
                                    <div
                                        key={dateIndex}
                                        className="h-10 flex items-center justify-center relative"
                                    >
                                        {/* Glow effect for active date */}
                                        {currentIndexes[colIndex] === dateIndex && (
                                            <div
                                                className="absolute inset-0 opacity-20 blur-xl"
                                                style={{ backgroundColor: column.color }}
                                            ></div>
                                        )}

                                        <span
                                            className={`text-sm font-bold tracking-wider relative z-10 transition-all duration-200 ${currentIndexes[colIndex] === dateIndex
                                                ? 'scale-110 text-white drop-shadow-lg'
                                                : 'scale-100 text-gray-300'
                                                }`}
                                            style={{
                                                textShadow:
                                                    currentIndexes[colIndex] === dateIndex
                                                        ? `0 0 10px ${column.color}, 0 0 20px ${column.color}`
                                                        : 'none'
                                            }}
                                        >
                                            {item.postponedFrom ? (
                                                <>
                                                    <span className="flex gap-2">
                                                        {item.postponedFrom.map((oldDate, i) => (
                                                            <span
                                                                key={i}
                                                                className="text-xs line-through tracking-tighter"
                                                            >
                                                                {oldDate}
                                                            </span>
                                                        ))}
                                                    </span>
                                                    <span>
                                                        {item.value}{' '}
                                                        {item.label && (
                                                            <span className="text-[10px]">
                                                                [{item.label}]
                                                            </span>
                                                        )}
                                                    </span>
                                                </>
                                            ) : (
                                                item.value
                                            )}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Active indicator bar */}
                        <div
                            className="h-1 w-full transition-all duration-500"
                            style={{
                                backgroundColor: isRandomizing ? '#9a2a2a' : column.color,
                                opacity: isRandomizing ? 0.5 : 1
                            }}
                        ></div>
                    </div>
                ))}
            </div>

            {/* Mobile: Horizontal Carousel */}
            <div className="sm:hidden relative mx-auto  px-4">
                {/* Carousel Container */}
                <div
                    ref={carouselRef}
                    className="relative h-[75px] overflow-hidden"
                >
                    {dateColumns.map((column, colIndex) => (
                        <div
                            key={colIndex}
                            style={{ transform: `translateX(${(colIndex - currentSlide) * 100}%)` }}
                            className="absolute top-0 left-0 w-full h-full transition-transform duration-500 ease-in-out"
                        >
                            <div className=" px-20  shadow-lg h-full">
                                {/* Column Header */}
                                <div
                                    className="flex items-center rounded-b-2xl rounded-t-[2px] justify-center py-1 px-4  bg-gradient-to-r from-[#04355ddb] via-[#e3373799] to-[#04355dcd]"
                                >
                                    <span
                                        className="mr-3 drop-shadow-lg"
                                        style={{ color: column.color }}
                                    >
                                        {column.icon}
                                    </span>
                                    <span
                                        className="text-base font-bold uppercase tracking-wider text-white drop-shadow-md"
                                    >
                                        {column.title}
                                    </span>
                                </div>

                                {/* Sliding Dates Container */}
                                <div
                                    className="relative rounded-t-2xl  h-16 overflow-hidden bg-gradient-to-b from-[#020531] to-[#050614]"
                                >
                                    <div
                                        className="transition-all duration-300 "
                                        style={{
                                            transform: `translateY(-${currentIndexes[colIndex] * 100}%)`,
                                            transition: isRandomizing
                                                ? 'transform 120ms cubic-bezier(0.4, 0, 0.6, 1)'
                                                : 'transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1)'
                                        }}
                                    >
                                        {column.dates.map((item, dateIndex) => (
                                            <div
                                                key={dateIndex}
                                                className="h-10 flex px-2 items-center justify-center relative"
                                            >
                                                {/* Glow effect for active date */}
                                                {currentIndexes[colIndex] === dateIndex && (
                                                    <div
                                                        className="absolute inset-0 opacity-20 blur-2xl"
                                                        style={{ backgroundColor: column.color }}
                                                    ></div>
                                                )}

                                                <span
                                                    className={`text-lg font-bold tracking-wider leading-none relative z-10 transition-all duration-200 ${currentIndexes[colIndex] === dateIndex
                                                        ? 'scale-110 text-white drop-shadow-md'
                                                        : 'scale-100 text-gray-300'
                                                        }`}
                                                    style={{
                                                        textShadow:
                                                            currentIndexes[colIndex] === dateIndex
                                                                ? `0 0 12px ${column.color}, 0 0 24px ${column.color}`
                                                                : 'none'
                                                    }}
                                                >
                                                    {item.postponedFrom ? (
                                                        <>
                                                            <span className="flex gap-2">
                                                                {item.postponedFrom.map((oldDate, i) => (
                                                                    <span
                                                                        key={i}
                                                                        className="text-xs line-through tracking-tighter"
                                                                    >
                                                                        {oldDate}
                                                                    </span>
                                                                ))}
                                                            </span>
                                                            <span>
                                                                {item.value}{' '}
                                                                {item.label && (
                                                                    <span className="text-xs">
                                                                        [{item.label}]
                                                                    </span>
                                                                )}
                                                            </span>
                                                        </>
                                                    ) : (
                                                        item.value
                                                    )}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Active indicator bar */}

                            </div>
                        </div>
                    ))}
                </div>

                {/* Carousel Navigation */}

            </div>

            {/* Status bar */}

        </div>
    );
};

export default Marquee;
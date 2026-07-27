import React, { useMemo } from "react";

const PeopleSlider = ({ items = [] }) => {

    // -------- Prepare data --------
    const slotMeta = [
        { cls: "row-span-2", type: "vertical" },
        { cls: "col-span-2", type: "horizontal" },
        { cls: "", type: "image" },
        { cls: "row-span-2", type: "vertical" },
        { cls: "", type: "image" },
        { cls: "row-span-2", type: "vertical" },
        { cls: "", type: "image" },
        { cls: "", type: "image" },
    ];

    // Function to shuffle array randomly
    const shuffleArray = (array) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    };

    // repeat items twice for infinite loop
    const renderItems = useMemo(() => {
        if (!items.length) return [];
        const pattern = [];

        // Shuffle the items array randomly each time
        const shuffledItems = shuffleArray(items);

        // group into 8-slots pattern
        for (let i = 0; i < shuffledItems.length; i += 8) {
            const group = [];
            for (let s = 0; s < 8; s++) {
                group.push(shuffledItems[(i + s) % shuffledItems.length]);
            }
            pattern.push(group);
        }

        return [...pattern, ...pattern, ...pattern, ...pattern]; // duplicate
    }, [items]); // This will re-shuffle whenever items prop changes

    return (
        <div className="w-full overflow-hidden flex justify-center text-red-100">
            <div className="people-infinite">
                {renderItems.map((chunk, ci) => (
                    <div
                        key={ci}
                        className="grid grid-cols-4 lg:gap-5 min-h-[80vh] gap-2 lg:w-[80vw] w-[200vw] lg:mx-2.5 mx-1"
                    >
                        {chunk.map((person, i) => {
                            const meta = slotMeta[i];
                            const base = `lg:border-4 border-2 border-red-100/50 overflow-hidden flex bg-gradient-to-br shadow-lg shadow-slate-900/50 from-red-900/20 to-red-800/10 backdrop-blur-sm  ${meta.cls} relative`;

                            if (meta.type === "vertical") {
                                return (
                                    <div key={`${ci}-${i}-${person.id || person.name}`} className={base + " flex-col group "}>
                                        <div className="relative overflow-hidden flex-1 min-h-0">
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <img
                                                    src={person.image}
                                                    className=" h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                    alt={person.name}
                                                />
                                            </div>
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        </div>
                                        <div className="p-3 lg:p-4 bg-gradient-to-t from-red-950/90 to-red-900/70 border-t border-red-100/20 flex-shrink-0">
                                            <div className="font-bold lg:text-lg text-sm tracking-wide text-red-50 drop-shadow-sm line-clamp-1">
                                                {person.name}
                                            </div>
                                            <div className="text-xs lg:text-sm opacity-90 text-red-100/90 mt-1 leading-tight line-clamp-2">
                                                {person.position}
                                            </div>
                                        </div>
                                        <div className="absolute top-2 right-2 w-2 h-2 bg-red-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                );
                            }

                            if (meta.type === "horizontal") {
                                return (
                                    <div key={`${ci}-${i}-${person.id || person.name}`} className={base + " lg:h-[15vw] h-full flex-row group min-h-0"}>
                                        <div className="relative w-1/3 overflow-hidden flex-shrink-0">
                                            <div className="absolute inset-0 flex items-center justify-start bg-gradient-to-l from-red-900/70 to-red-900/500 ">
                                                <img
                                                    src={person.image}
                                                    className=" h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                    alt={person.name}
                                                />
                                            </div>
                                            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        </div>
                                        <div className="p-3 lg:p-4 flex flex-col justify-center bg-gradient-to-l from-red-950/90 to-red-900/70 flex-1 min-w-0">
                                            <div className="font-bold lg:text-2xl text-sm tracking-wide text-red-50 drop-shadow-sm">
                                                {person.name}
                                            </div>
                                            <div className="text-xs lg:text-sm opacity-90 text-red-100/90 mt-1 leading-tight line-clamp-2">
                                                {person.position}
                                            </div>
                                        </div>
                                        <div className="absolute top-2 left-2 w-2 h-2 bg-red-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                );
                            }

                            return (
                                <div key={`${ci}-${i}-${person.id || person.name}`} className={base + " lg:h-[15vw] h-full relative group min-h-0"}>
                                    <div className="relative w-full h-full flex items-start justify-center overflow-hidden">
                                        <div className="absolute top-0 h-full  flex items-start justify-center">
                                            <img
                                                src={person.image}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                alt={person.name}
                                            />
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                    </div>

                                    <div
                                        className="
                                            absolute bottom-0 left-0 w-full h-1/2
                                            bg-gradient-to-t from-red-950/95 via-red-900/80 to-red-800/70 text-white p-3 lg:p-4
                                            translate-y-full group-hover:translate-y-0
                                            transition-all duration-500 ease-out
                                            border-t border-red-100/20
                                            flex flex-col justify-end
                                        "
                                    >
                                        <div className="font-bold lg:text-base text-sm tracking-wide mb-1 text-red-50 line-clamp-1">
                                            {person.name}
                                        </div>
                                        <div className="text-xs lg:text-sm opacity-95 text-red-100/95 leading-tight line-clamp-2">
                                            {person.position}
                                        </div>
                                        <div className="absolute top-3 right-3 w-2 h-2 bg-red-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    </div>

                                    {/* Always visible mini-info */}
                                    <div className="absolute bottom-0 left-0 w-full p-2 lg:p-3 bg-gradient-to-t from-black/80 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                                        <div className="font-semibold lg:text-sm text-xs text-white drop-shadow-lg line-clamp-1">
                                            {person.name}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PeopleSlider;
import CountdownSmall from "../Home/CountdownSmall";

const Upperbanner = () => {
    return (
        <div className="lg:px-20   bg-gradient-to-l from-[#d68c8a] via-[#f3b0ae] to-[#d68c8a] lg:py-5 py-5 flex lg:flex-row flex-col justify-between lg:gap-y-5">
            {/* Left side: Title and image */}
            <div className="flex lg:flex-row flex-col lg:items-center items-center lg:text-start text-center gap-4">
                <img
                    src="https://i.ibb.co.com/S4K1gzMn/peccii.png"
                    alt="University Logo"
                    className="lg:w-28 w-[136px] rounded-full border-white border-2"
                />
                <div className="flex flex-col justify-end">
                    <p className="lg:text-xl lg:block font-bold text-white hidden text-2xl">PECCII-2026</p>
                    <p className="text-xl lg:px-0 px-10 font-medium text-[#023455] tinos-bold lg:leading-snug leading-none">
                        International Conference on <br />  Power, Electronics, Communications, Computing, and Intelligent Infrastructure 2026
                    </p>
                    <CountdownSmall targetDate="2026-06-17T00:00:00" />
                </div>
            </div>

            {/* Right side: Partner logos */}
            <div className=" flex items-start lg:items-start h-fit lg:mt-0 mt-2 justify-center pb-0 lg:justify-end gap-6">
                <div className="flex flex-col justify-center items-center">
                    <img
                        src="https://i.ibb.co/cKCC02YG/pabna-university-of-science-and-technology-275200.png"
                        alt="University Logo"
                        className="lg:h-20 h-12 inline-block"
                    />
                    <p className="lg:text-[12px] text-[10px] text-slate-50">Organizing Partner</p>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <img
                        src="https://i.ibb.co.com/wN9Xm18c/eee.png"
                        alt="IEEE"
                        className=" lg:h-20 h-12 inline-block"
                    />
                    <p className="lg:text-[12px] text-[10px] text-center text-slate-50">Technical Co-Sponsor</p>
                </div>

            </div>
        </div>
    );
};

export default Upperbanner;

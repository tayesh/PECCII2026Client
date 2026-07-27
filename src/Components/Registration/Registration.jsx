import React from 'react';
import { Link } from 'react-router-dom';

const RegistrationTable = () => {
    const primaryColor = '#923330';
    const secondaryColor = '#bc423e';
    const lightBg = '#f8f1f1';

    return (
        <div className='lg:m-16 md:m-8 m-2 px-2 md:px-4'>
            <div className="mb-10 text-center">
                <h1 className="text-3xl md:text-4xl font-bold mb-2 tinos-bold" style={{ color: primaryColor }}>REGISTRATION</h1>
                <div className="w-16 md:w-24 h-1 mx-auto mb-6" style={{ backgroundColor: primaryColor }}></div>
                <p className="text-sm md:text-lg max-w-3xl mx-auto px-4">
                    The following registration fees will be applied to all participants (Authors/Attendees)
                </p>
            </div>
            <div className="overflow-x-auto px-0 md:px-10">
                <table className="md:min-w-full w-full border-collapse shadow-lg bg-white/70 shadow-[#92333081] rounded-md lg:text-lg text-[10px] md:text-sm">
                    <thead>
                        <tr style={{ backgroundColor: primaryColor }} className="text-white">
                            <th className="py-2 md:py-3 px-2 md:px-4 text-left font-bold border">Category</th>
                            <th className="py-2 px-2 md:px-4 text-center font-medium border">Local (BDT)</th>
                            <th className="py-2 px-2 md:px-4 text-center font-medium border">Foreign (US$)</th>
                        </tr>
                        <tr style={{ backgroundColor: secondaryColor }} className="text-white">
                            <th className="py-1 md:py-2 px-2 md:px-4 text-center font-medium border text-[9px] md:text-base" colSpan={3}>IEEE Member</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* IEEE Member */}
                        <tr>
                            <td className="py-2 px-2 md:px-4 w-[40%] md:w-[35%] font-semibold border" style={{ color: primaryColor }}>General Author</td>
                            <td className="py-2 px-2 md:px-4 text-center border">8,000</td>
                            <td className="py-2 px-2 md:px-4 text-center border">250</td>
                        </tr>
                        <tr>
                            <td className="py-2 px-2 md:px-4 font-semibold border" style={{ color: primaryColor }}>Student Author</td>
                            <td className="py-2 px-2 md:px-4 text-center border">6,000</td>
                            <td className="py-2 px-2 md:px-4 text-center border">200</td>
                        </tr>
                        <tr>
                            <td className="py-2 px-2 md:px-4 font-semibold border" style={{ color: primaryColor }}>Life Member</td>
                            <td className="py-2 px-2 md:px-4 text-center border">6,000</td>
                            <td className="py-2 px-2 md:px-4 text-center border">200</td>
                        </tr>
                        <tr style={{ backgroundColor: secondaryColor }} className="text-white">
                            <th className="py-1 md:py-2 px-2 md:px-4 text-center font-medium border text-[9px] md:text-base" colSpan={3}>Non-IEEE Member</th>
                        </tr>
                        <tr>
                            <td className="py-2 px-2 md:px-4 font-semibold border" style={{ color: primaryColor }}>General Author</td>
                            <td className="py-2 px-2 md:px-4 text-center border">10,000</td>
                            <td className="py-2 px-2 md:px-4 text-center border">300</td>
                        </tr>
                        <tr>
                            <td className="py-2 px-2 md:px-4 font-semibold border" style={{ color: primaryColor }}>Student Author</td>
                            <td className="py-2 px-2 md:px-4 text-center border">8,000</td>
                            <td className="py-2 px-4 text-center border">250</td>
                        </tr>
                        <tr>
                            <td className="py-2 px-2 md:px-4 font-semibold border" style={{ color: primaryColor }}>Participant</td>
                            <td className="py-2 px-2 md:px-4 text-center border">8,000</td>
                            <td className="py-2 px-2 md:px-4 text-center border">250</td>
                        </tr>
                    </tbody>
                </table>

                <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                    {/* Fees Include & Rules */}
                    <div className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl border border-gray-100">
                        <h2 className="text-lg md:text-xl font-bold text-[#923330] mb-4 md:mb-6 flex items-center gap-2">
                            <span className="w-1.5 md:w-2 h-6 md:h-8 bg-[#923330] rounded-full"></span>
                            Registration fees will include
                        </h2>
                        <ul className="space-y-3 md:space-y-4 text-xs md:text-sm text-gray-600">
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>Each registration covers the presentation of a single paper. For each additional paper, the authors are required to pay an extra fee of 5000 BDT (for local authors) or 100 USD (for foreign authors).</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>Authors are not eligible for any travel grant</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>Registration includes entry to all technical events of PECCII 2026.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>The listed registration rates are valid only up to the registration deadline. A 20% increased rate will be applied after the deadline.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>Category is defined by the author’s affiliation mentioned in the paper.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>Page limit: Max 6 pages (including all figures, tables, and references. Under any circumstances cannot exceed the limit of 6 pages)</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>Any one from the authors can present the registered paper</span>
                            </li>
                        </ul>
                    </div>

                    {/* Logistics & Attendance */}
                    <div className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl border border-gray-100">
                        <h2 className="text-lg md:text-xl font-bold text-[#923330] mb-4 md:mb-6 flex items-center gap-2">
                            <span className="w-1.5 md:w-2 h-6 md:h-8 bg-[#923330] rounded-full"></span>
                            Attendance & Logistics
                        </h2>
                        <ul className="space-y-3 md:space-y-4 text-xs md:text-sm text-gray-600">
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>Only full-time regular students with valid proof will be considered under the Student Author category.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>Only authors with active IEEE membership valid through December 2026 will qualify for the IEEE Author category.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span className="text-[#ef3f39d6] font-bold">Only full registrations include the registration kit. Registration kits are not provided for additional paper registrations. </span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>In-person attending registered Co-authors, and Participants will receive conference kits, food, gala dinner, and other applicable benefits.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>In case of emergency, an author may transfer his/her registration to the co-author of the same paper with necessary authorization letter and payment arrangement (if needed).–PLEASE CHECK with others</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#923330] font-bold">•</span>
                                <span>During registration for physical presentation, author needs to pre-book (prior confirmation) the lunch/dinner and collect coupons physically from the registration booth during the conference</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 md:my-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Step 1: Payment Method */}
                    <section className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden flex flex-col">
                        <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-[#923330]/5 rounded-bl-full -mr-12 -mt-12 md:-mr-16 md:-mt-16"></div>
                        <h2 className="text-xl md:text-2xl font-bold text-[#923330] mb-6 md:mb-8 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-[#923330] text-white rounded-full text-sm md:text-lg shadow-lg">1</span>
                            Step1: Payment Method
                        </h2>

                        <div className="space-y-4 md:space-y-6 flex-grow flex flex-col justify-between">
                            <div className="flex items-center gap-2 text-[#923330] font-bold uppercase tracking-wider text-[10px] md:text-sm">
                                <div className="w-6 md:w-8 h-[2px] bg-[#923330]"></div>
                                Online Method: (Credit/Debit Card/MobileBanking/NetBanking/bKash)
                            </div>
                            
                            <div className="space-y-3 md:space-y-4">
                                <a 
                                    href="/peregistration-formccii26" 
                                    className="group flex items-center justify-between p-3 md:p-4 bg-gray-50 border border-gray-100 rounded-xl md:rounded-2xl hover:border-[#923330] hover:bg-white transition-all shadow-sm hover:shadow-md"
                                >
                                    <span className="font-bold text-lg md:text-gray-700 group-hover:text-[#923330]">Author Registration Payment Portal</span>
                                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center group-hover:bg-[#923330] group-hover:text-white transition-all text-xs md:text-base">
                                        →
                                    </div>
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* Step 2: Form Submission */}
                    <section className="bg-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden flex flex-col">
                        <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-emerald-50 rounded-bl-full -mr-12 -mt-12 md:-mr-16 md:-mt-16"></div>
                        <h2 className="text-xl md:text-2xl font-bold text-emerald-600 mb-6 md:mb-8 flex items-center gap-3">
                            <span className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-emerald-600 text-white rounded-full text-sm md:text-lg shadow-lg">2</span>
                            Step2: Fill out Online Registration Form
                        </h2>

                        <div className="bg-emerald-50/50 p-4 md:p-6 rounded-xl md:rounded-2xl border border-emerald-100 mb-6 md:mb-8">
                            <p className="text-emerald-800 text-xs md:text-sm leading-relaxed text-justify">
                                Please keep a copy of the payment slip after paying the registration fee, as you will need to upload it in the online registration form.
                            </p>
                        </div>

                        <div className="mt-auto">
                            <a 
                                href="/complete-registration-details" 
                                className="btn w-full h-12 md:h-16 bg-emerald-600 hover:bg-emerald-700 text-white border-none rounded-xl md:rounded-2xl text-sm md:text-lg font-bold shadow-lg shadow-emerald-200 flex items-center justify-center"
                            >
                                After completing the payment, fill up this Google form
                            </a>
                        </div>
                    </section>
                </div>

                    {/* Registration Procedures */}
                    <section className="bg-gray-900 p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-48 md:w-64 h-48 md:h-64 bg-[#923330]/20 rounded-full -ml-24 md:-ml-32 -mt-24 md:-mt-32 blur-3xl"></div>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-10 text-center relative z-10">Registration Procedures</h2>
                        <p className="text-xs md:text-gray-400 text-center mb-8 md:mb-12 max-w-2xl mx-auto italic">A paper will appear in the proceedings:</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 relative z-10">
                            {[
                                "If at least one of the authors of the finally accepted paper registers by paying appropriate fees before the registration deadline,",
                                "Submit online the IEEE e-copyright form",
                                "Upload camera-ready version of the paper (as per the instructions),",
                                "Fills up the Google form ( will be provided later ), and Presents the paper as per the schedule."
                            ].map((step, i) => (
                                <div key={i} className="flex gap-4 p-4 md:p-5 bg-white/5 rounded-xl md:rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                    <div className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold text-[10px] md:text-xs mt-0.5 md:mt-1">
                                        ✓
                                    </div>
                                    <p className="text-xs md:text-sm text-gray-300 leading-relaxed">{step}</p>
                                </div>
                            ))}
                        </div>
                        
                        <div className="mt-8 md:mt-12 text-center border-t border-white/10 pt-6 md:pt-8 flex flex-col items-center">
                            <p className="text-[8px] md:text-[10px] text-gray-500 uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4">Official Submission Reference</p>
                            <Link 
                                to="/camera-submission-guidelines"
                                className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-white/5 border border-white/10 rounded-lg md:rounded-xl text-[10px] md:text-xs font-bold hover:bg-white hover:text-gray-900 transition-all uppercase tracking-widest text-center"
                            >
                                <span className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                Camera Ready Paper Submission Guidelines
                            </Link>
                        </div>
                    </section>
            </div>
        </div>
    );
};

export default RegistrationTable;
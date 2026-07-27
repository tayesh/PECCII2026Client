const Guideline = () => {
    return (
        <div className="px-4 sm:px-8 md:px-20  py-10 ">
            <div className="shadow-lg lg:px-20 px-5 py-16 bg-white/70 shadow-[#92333081] rounded-md">
                <h2 className="text-2xl sm:text-3xl font-semibold animate-fadeIn">
                    Paper Submission Guidelines
                </h2>

                <div className="divider divider-error animate-slideInLeft"></div>

                <div className="space-y-6 lg:px-10  text-lg sm:text-xl">
                    
                    
                    
                    <p>Prospective authors are kindly invited to submit original papers (4-6 page pdf version following IEEE double-column template) to PECCII 2026 through our Online Paper Submission System. All submitted papers should contain original, unpublished results, experimental or theoretical.</p>
                    
                    <p>A paper will appear in the proceedings if at least one of the authors of the accepted paper registers before the registration deadline. Presenting the accepted paper is a prerequisite for appearing in the IEEE Xplore. “IEEE reserves the right to exclude a paper from distribution after the conference (e.g., removal from IEEE Xplore) if the paper is not presented at the conference.”</p>
                    
                    <p>Submitted papers should satisfy the criteria listed below and must not be under consideration for publication elsewhere.</p>
                    
                    <ul className="list-disc list-outside  text-justify">
                        <li>Paper template: The paper submission template (IEEE double-column) can be found at: <a href="https://www.ieee.org/conferences/publishing/templates.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Manuscript Templates for Conference Proceeding</a></li>
                        <li>Paper length: Maximum 6 pages, including all figures, tables, and references</li>
                        <li>Allowable file size: 2 MB</li>
                        <li>Paper submission: Submit your paper (PDF version only) through our online paper submission system.</li>
                        <li>Paper Size: US Letter or A4</li>
                        <li>Fonts: Embed all fonts in your PDF file. Type 3 fonts are not allowed.</li>
                        <li>File Format: Adobe PDF (.pdf)</li>
                        <li>At this stage, the authors SHOULD NOT include their names, affiliations, postal addresses, and email addresses in the paper.</li>
                        <li>Plagiarism and Multiple Submissions: PECCII 2026 will strictly follow IEEE policies for plagiarism and multiple submissions. Please check details in the following links: <a href="https://www.ieee.org/publications/rights/plagiarism/plagiarism.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">IEEE policies for plagiarism</a>, <a href="https://www.ieee.org/publications/rights/multi-sub-guidelines-intro.html" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">IEEE policies for multiple submissions</a></li>
                    </ul>
                </div>
            </div>
            <div className="text-xl text-center max-w-5xl mx-auto mt-10 px-20 space-y-5 shadow-lg shadow-[#92333081] rounded-md  py-10">
                <h2>This conference uses Microsoft CMT for the submission and review process.</h2>
                <p>
                    The Microsoft CMT service was used for managing the peer-reviewing process for this conference.
                    This service was provided for free by Microsoft and they bore all expenses, including costs for
                    Azure cloud services as well as for software development and support.
                </p>
            </div>


            {/* Animation styles */}
            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes slideInLeft {
                    from { opacity: 0; transform: translateX(-20px); }
                    to { opacity: 1; transform: translateX(0); }
                }

                .animate-fadeIn {
                    animation: fadeIn 0.8s ease-in-out forwards;
                }

                .animate-slideInLeft {
                    animation: slideInLeft 0.6s ease-in-out 0.3s forwards;
                }
            `}</style>
        </div>
    );
};

export default Guideline;

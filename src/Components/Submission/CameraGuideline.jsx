import React from 'react';
import { motion } from 'framer-motion';
import { FileCheck, CreditCard, Upload, Presentation, AlertCircle, Download, Clipboard } from 'lucide-react';
import StepSection from './StepSection';
import RequirementCard from './RequirementCard';
import { Link } from 'react-router-dom';

const CameraGuideline = () => {
    const primaryColor = '#923330';

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        // Alert user if needed
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-12 roboto">
            {/* Header Section */}
            <header className="mb-10 text-center">
                <h1 className="text-4xl font-bold tinos-bold mb-4" style={{ color: primaryColor }}>
                    Camera Ready Submission Guidelines
                </h1>
                <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    Authors are requested to check the formatting of the paper prior to final camera ready submission.
                    A paper will appear in the proceedings of PECCII 2026:
                </p>
            </header>

            {/* Key Requirements Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <RequirementCard
                    icon={CreditCard}
                    text="If at least one of the authors of the finally accepted paper registers by paying appropriate fees before the registration deadline"
                />
                <RequirementCard
                    icon={FileCheck}
                    text="Submit online the IEEE e-copyright form"
                />
                <RequirementCard
                    icon={Upload}
                    text="Upload camera-ready version of the paper (as per the instructions)"
                />
                <RequirementCard
                    icon={Presentation}
                    text="Presents the paper as per the schedule."
                />
            </div>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl mb-12 shadow-sm">
                <p className="text-amber-900 font-semibold text-xs text-justify tracking-wider">

                </p>
                <div className="flex items-center gap-3 mb-2">
                    <AlertCircle className="text-amber-600" size={24} />
                    <h2 className="text-lg font-bold text-amber-800">Critical Deadline</h2>
                </div>
                <p className="text-amber-900 font-bold text-xl uppercase tracking-wider">
                    The final camera ready paper is due on: <span className="text-red-600">May 22, 2026</span>
                </p>
                <p className="text-amber-700 text-justify text-sm mt-2">
                    IEEE reserves the right to exclude an accepted paper from distribution after the conference, including exclusion from IEEE Xplore, if the submission does not meet IEEE standards for scope and/or quality. Articles excluded from further distribution shall be archived by IEEE but shall not be indexed or appear on IEEE Xplore.
                </p>
            </div>

            <p className="text-lg font-medium text-gray-700 mb-6">
                Please follow the steps below to finalize the camera-ready version of your paper:
            </p>

            {/* 6 Steps Accordion */}
            <div className="space-y-4">
                <StepSection stepNumber="1" title="Final Camera Ready Paper Preparation">
                    <p className="mb-4">Authors must prepare the final manuscript according to the PECCII 2026 formatting standards. Ensure that the paper title and author list are final.</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Basic Requirements:</strong> You are requested to revise your manuscript carefully according to the comments of the reviewers and do thorough proofreading of the manuscript to confirm that it will require no revision. Please carefully correct grammatical errors and typos. Please properly format the paper. Prepare your paper using the standard IEEE conference templates and check the PECCII 2026 template.</li>
                        <li><strong>Paper Length:</strong> Maximum 6 pages  (including all figures, tables, and references. Under any circumstances cannot exceed the limit of 6 pages).</li>
                        <li><strong>Allowable file size:</strong> 5 MB.</li>
                        <li><strong>Name an Affiliations:</strong> At this stage, the authors must include their names, affiliations, postal addresses, and email addresses in the paper. (Author List and order must remain unchanged)</li>
                        <li><strong>Header (Top left side):</strong> International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure 2026 (PECCII), 17-18 June 2026, PUST, Pabna, Bangladesh</li>
                        <li><strong>Footer (Bottom left side):</strong> Include the correct copyright notice on the bottom of the first page of your source document:
                            <ul className="list-disc pl-8 mt-2 space-y-1 text-sm text-gray-600">
                                <li>For papers in which all authors are employed by the US government, the copyright notice is:<strong> U.S. Government work not protected by U.S. copyright </strong></li>
                                <li>For papers in which all authors are employed by a Crown government (UK, Canada, and Australia), the copyright notice is: <strong>979-8-3195-3395-1/26/$31.00 ©2026 Crown</strong></li>
                                <li>For papers in which all authors are employed by the European Union, the copyright notice is: <strong>979-8-3195-3395-1/26/$31.00 ©2026 European Union  </strong></li>
                                <li>For all other papers the copyright notice is:<strong> 979-8-3195-3395-1/26/$31.00 ©2026 IEEE</strong></li>
                            </ul>
                        </li>
                        <li><strong>Plagiarism:</strong> You need to check the similarity report and reduce the similarity of your paper below 30%. The conference committee will not be able to process your paper if the similarity is more than 30%.<Link className="text-blue-600 hover:underline" to="https://www.ieee.org/publications/rights/plagiarism">IEEE Plagiarism Policy</Link></li>
                        <li><strong>Template:</strong> Use the standard IEEE A4 Conference Template. <Link className="text-blue-600 hover:underline" to="https://www.ieee.org/conferences/publishing/templates">Template Reference</Link></li>
                    </ul>
                </StepSection>

                <StepSection stepNumber="2" title="IEEE xplore Compatibility & Conversion">
                    <p className="mb-4">
                        The final camera-ready pdf file of your paper must be <strong>IEEE Xplore Compatible</strong>. You may convert your paper from your source application format to Xplore-compatible PDF by using <Link className="text-blue-600 hover:underline" to="https://ieee-pdf-express.org/">IEEE PDF eXpress.</Link>
                    </p>

                    <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 mb-6">
                        <h4 className="font-bold text-[#923330] mb-3 flex items-center gap-2">
                            <FileCheck size={18} /> IEEE PDF eXpress Procedure:
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-[#923330]/10 text-[#923330] rounded-full flex items-center justify-center font-bold text-[10px]">1</span>
                                <span>First-time users should create an IEEE PDFeXpress® account, entering basic contact information, and getting confirmation of account creation email.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-[#923330]/10 text-[#923330] rounded-full flex items-center justify-center font-bold text-[10px]">2</span>
                                <span>Login to IEEE PDFeXpress using: <strong>70991X</strong> for the Conference ID, your registered email address, and your password.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-[#923330]/10 text-[#923330] rounded-full flex items-center justify-center font-bold text-[10px]">3</span>
                                <span>Upload the source file that contains your paper for conversion.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-[#923330]/10 text-[#923330] rounded-full flex items-center justify-center font-bold text-[10px]">4</span>
                                <span>Receive by email the IEEE Xplore-compatible PDF of your paper.</span>
                            </li>
                        </ul>
                    </div>

                    <ul className="list-disc pl-6 space-y-3">
                        <li><strong>File Naming:</strong> The final camera ready pdf file that is generated from the IEEE PDF eXpress (or passed by the PDF eXpress compliant checking) should be renamed as <code className="bg-gray-100 px-2 py-1 rounded text-[#923330]">{"{PID}.pdf"}</code> (e.g., 128.pdf).</li>
                        <li><strong>Compliance Proof:</strong> Please along with IEEE PDF eXpress compliant pdf file preserve a copy of the compliance message from PDF eXpress which needs to be submitted during your registration. The submitted proof should be renamed as <code className="bg-gray-100 px-2 py-1 rounded text-[#923330]">PID_express.pdf</code>.</li>
                    </ul>
                </StepSection>

                <StepSection stepNumber="3" title="Camera Ready Submission">
                    <p className="mb-4">Login to your Microsoft CMT Author Portal.
                        Upload your final camera ready PDF file of the paper (Generated from IEEE PDF eXpress or Passed the PDF eXpress compliant check) by clicking the “Create Camera Ready Submission” field shown in “Actions” Column of the Author Console and submit your final camera ready through the system. The submitted proof should be renamed as PID_express.pdfFor Example: 128_express.pdf</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Access the portal at <a href="https://cmt3.research.microsoft.com/PECCII2026/" className="text-blue-600 hover:underline">Microsoft CMT</a>.</li>
                        <li>All submissions must have no password protection on the PDF file, and all fonts must be embedded.</li>
                        <li>All submitted papers must be written in English.</li>
                    </ul>
                </StepSection>

                <StepSection stepNumber="4" title="Copyright Form Submission">
                    <p className="mb-4">
                        Transferring the IEEE copyright form electronically is a necessary requirement for publishing your paper in IEEE Xplore. <strong>Note: ONLY electronic submission of copyright form is allowed.</strong>
                    </p>

                    <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 mb-6">
                        <h4 className="font-bold text-[#923330] mb-3 flex items-center gap-2">
                            <FileCheck size={18} /> Copyright Submission Procedure:
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-[#923330]/10 text-[#923330] rounded-full flex items-center justify-center font-bold text-[10px]">1</span>
                                <span>Login to your <a href="https://cmt3.research.microsoft.com/PECCII2026/" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline font-bold">Microsoft CMT Author Portal</a>.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-[#923330]/10 text-[#923330] rounded-full flex items-center justify-center font-bold text-[10px]">2</span>
                                <span>Click on the <strong>"Submit the IEEE Copyright Form"</strong> field in the "Actions" Column of the Author Console.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-[#923330]/10 text-[#923330] rounded-full flex items-center justify-center font-bold text-[10px]">3</span>
                                <span>Follow the instructions of the electronic IEEE Copyright Form (eCF) to complete the submission.</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="flex-shrink-0 w-6 h-6 bg-[#923330]/10 text-[#923330] rounded-full flex items-center justify-center font-bold text-[10px]">4</span>
                                <span>Download the created PDF copyright document or use the copy sent to your email.</span>
                            </li>
                        </ul>
                    </div>

                    <ul className="list-disc pl-6 space-y-3">
                        <li><strong>File Naming:</strong> A copy of the copyright form needs to be uploaded during final camera ready submission as an additional document. Please rename it as <code className="bg-gray-100 px-2 py-1 rounded text-[#923330]">PID_copyright.pdf</code>.</li>
                        <li><strong>Automatic Storage:</strong> The document will be stored on the IEEE file system automatically once completed.</li>
                        <li><strong>Note :</strong> ONLY electronic submission of copyright form is allowed and transferring IEEE copyright form electronically is a necessary requirement for publishing your paper in IEEE Xplore.</li>
                    </ul>
                </StepSection>

                <StepSection stepNumber="5" title="Registration & Payment Proof">
                    <p className="mb-4">Please check registration details at the conference website and do your registration in order to participate in the PECCII 2026. Authors are required to register and pay their registration fee by the Deadline. Note that for each paper, one of the authors must complete the author registration and pay their registration fee by the Deadline. Please use the following link</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><a href="/registration" className="text-blue-600 hover:underline">Registration</a>.</li>
                        <li>A scanned copy (PDF) of your payment slip needs to be uploaded by renaming it as PID_payment.pdf . After completing the payment, fill up this Google form:</li>
                        <li><a href="/peregistration-formccii26" className="text-blue-600 hover:underline">Registration Form</a>.</li>
                        <li>For multiple presentation video uploads, please complete the form separately for each registered paper.</li>
                        
                        
                    </ul>
                </StepSection>

                <StepSection stepNumber="6" title="Paper Presentation">
                    <p className="mb-4">To be included in the proceedings, the paper must be presented during the conference on June 17-18, 2026.</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>The final technical program schedule will be published on the conference website by early June 2026.</li>
                        <li>Presenters should prepare their slides in 16:9 aspect ratio.</li>
                        <li>Contact the organizing committee if you have any scheduling conflicts.</li>
                    </ul>
                </StepSection>
            </div>

            {/* Summary Table */}
            <div className="mt-16">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <FileCheck size={28} className="text-[#923330]" /> Summary of Submission Files
                </h2>
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-left">
                            <thead className="bg-[#923330] text-white">
                                <tr>
                                    <th className="py-4 px-6 font-semibold uppercase text-xs tracking-wider">File Content</th>
                                    <th className="py-4 px-6 font-semibold uppercase text-xs tracking-wider">File Naming Format</th>
                                    <th className="py-4 px-6 font-semibold uppercase text-xs tracking-wider text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-gray-600">
                                {[
                                    { content: 'Main Camera-Ready Paper (PDF)', format: 'PID.pdf (Example: 128.pdf' },
                                    { content: 'IEEE PDF Xpress Confirmation', format: 'PID_express.pdf (Example: 128_express.pdf)  [IEEE PDF eXpress success message]' },
                                    { content: 'Signed Copyright Form', format: 'PID_copyright.pdf (Example: 128_copyright.pdf)' },
                                    { content: 'Payment Proof / Receipt', format: 'PID_payment.pdf (Example: 128_payment.pdf)' },
                                    { content: 'IEEE/Membership Proof (if applicable)', format: 'PID_ieee.pdf, (Example: 128_ieee.pdf), Provide proof of active IEEE membership valid till December 2026 (if applicable)' },
                                    { content: 'Student Status Proof (if applicable)', format: 'PID_student.pdf (Example: 128_student.pdf), Provide proof of valid studentship (if applicable)' },
                                    { content: 'Online Presenter', format: 'PID_online.pdf (Example: 128_online.pdf)' },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-6 text-sm font-medium text-gray-800">{row.content}</td>
                                        <td className="py-4 px-6">
                                            <code className="bg-gray-100 text-[#923330] px-2 py-1 rounded text-xs font-mono">
                                                {row.format}
                                            </code>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <button
                                                onClick={() => copyToClipboard(row.format)}
                                                className="p-2 hover:bg-[#923330]/10 rounded-lg text-gray-400 hover:text-[#923330] transition-colors"
                                                title="Copy Format"
                                            >
                                                <Clipboard size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Footer Note */}
            <footer className="mt-12 text-center text-gray-400 text-sm">
                <p>© 2026 PECCII Organizing Committee. All rights reserved.</p>
                <p>For support, please contact: <a href="mailto:info@peccii2026.org" className="underline">info@peccii2026.org</a></p>
            </footer>
        </div>
    );
};

export default CameraGuideline;

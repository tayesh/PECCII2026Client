import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

const CertificateLayout = () => {
    const [searchParams] = useSearchParams();
    
    const [tasks, setTasks] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);

    // Initial query params for direct access
    const initialName = searchParams.get('name');
    const initialId = searchParams.get('affiliation'); // Fixed mapping
    const initialPaperId = searchParams.get('paperId');

    const fetchTasks = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/certificate-tasks`, {
                credentials: 'include'
            });
            if (response.ok) {
                const data = await response.json();
                setTasks(data);

                // Find index: Prioritize Paper ID if available
                if (initialPaperId) {
                    const index = data.findIndex(t => t.paperId === initialPaperId);
                    if (index !== -1) setCurrentIndex(index);
                } else if (initialName) {
                    const index = data.findIndex(t => t.author === initialName);
                    if (index !== -1) setCurrentIndex(index);
                }
            }
        } catch (err) {
            console.error('Error fetching certificate tasks:', err);
        } finally {
            setLoading(false);
        }
    }, [initialName, initialPaperId]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (tasks.length === 0) return;
            if (e.key === 'ArrowRight') {
                setCurrentIndex(prev => (prev + 1) % tasks.length);
            } else if (e.key === 'ArrowLeft') {
                setCurrentIndex(prev => (prev - 1 + tasks.length) % tasks.length);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [tasks.length]);

    // Current displayed task
    const currentTask = tasks[currentIndex] || {
        author: initialName || "[PARTICIPANT NAME]",
        affiliation: initialId || "[INSTITUTION/AFFILIATION]",
        paperId: "0000",
        paperTitle: "N/A"
    };

    const name = currentTask.author;
    const affiliation = currentTask.affiliation;
    const paperId = currentTask.paperId;
    const paperTitle = currentTask.paperTitle;

    // Dynamic Font Size for long author lists
    const getNameFontSize = (nameStr) => {
        if (!nameStr) return 'text-xl';
        const len = nameStr.length;
        if (len > 120) return 'text-[11px]';
        if (len > 100) return 'text-[12px]';
        if (len > 80) return 'text-[14px]';
        if (len > 60) return 'text-[16px]';
        if (len > 40) return 'text-[18px]';
        return 'text-xl';
    };
    
    // Fix 15 logic: Consistent ID based on name hash
    const hashCode = (str) => {
        let h = 0;
        for (let i = 0; i < (str?.length || 0); i++) {
            h = Math.imul(31, h) + str.charCodeAt(i) | 0;
        }
        return Math.abs(h) % 9000 + 1000;
    };
    const certificateNo = `PECCII-2026-${hashCode(name + paperId)}`;

    if (loading && tasks.length === 0) {
        return <div className="min-h-screen flex items-center justify-center bg-stone-100 text-[#923330] font-bold">Loading certificate data...</div>;
    }

    return (
        <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4 lg:p-10 print:p-0">
            {/* Main Certificate Container */}
            <div 
                className="bg-white shadow-2xl relative overflow-hidden flex items-center justify-center print:shadow-none print:m-0"
                style={{
                    width: '296.5mm',
                    height: '189.7mm',
                    maxWidth: '100%',
                    aspectRatio: '297/189.7'
                }}
            >
                {/* 1. MANDATORY: The background decorative border frame image */}
                <div 
                    className="absolute inset-0 bg-[url('/1234.png')] bg-contain bg-no-repeat bg-center pointer-events-none"
                    style={{ zIndex: 0 }}
                />

                {/* 2. WATERMARK */}
                <div 
                    className="absolute inset-24 opacity-[0.03] pointer-events-none select-none overflow-hidden"
                    style={{ 
                        zIndex: 1,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='100'%3E%3Ctext transform='rotate(-30)' y='60' x='0' font-family='serif' font-weight='bold' font-size='16' fill='%23923330'%3EPECCII 2026%3C/text%3E%3C/svg%3E")`,
                        backgroundRepeat: 'repeat'
                    }}
                />

                {/* 3. CONTENT LAYER */}
                <div className="relative z-10 w-full h-full flex flex-col items-center px-[80px]">
                    
                    {/* LOGO SECTION - ABSOLUTE (Fixed for vertical space) */}
                    <div className="absolute top-[65px] left-0 right-0 w-full flex justify-between px-[100px] items-end pointer-events-none">
                        <img 
                            src="https://i.ibb.co.com/gFRWw3Rd/image-removebg-preview.png" 
                            className="h-[100px] object-contain" 
                            alt="PECCII Logo" 
                            onError={(e) => { e.target.style.visibility = 'hidden'; }}
                        />
                        <div className="flex h-[80px] items-end gap-2">
                            <img 
                                src="https://i.ibb.co/cKCC02YG/pabna-university-of-science-and-technology-275200.png" 
                                className="h-[65px] object-contain" 
                                alt="PUST Logo" 
                            />
                            <div className="w-[1px] h-[40px] bg-gray-200" />
                            <img 
                                src="https://i.ibb.co/wN9Xm18c/eee.png" 
                                className="h-[55px] object-contain" 
                                alt="IEEE Logo" 
                                onError={(e) => { e.target.style.visibility = 'hidden'; }}
                            />
                        </div>
                    </div>

                    {/* TITLE SECTION */}
                    <div className="flex flex-col items-center w-full mt-[115px]">
                        <h1 className="text-[#8B0000] text-4xl font-black tracking-widest uppercase mb-1 drop-shadow-sm">
                            Certificate
                        </h1>
                        <div className="flex flex-col items-center w-full">
                            <div className="w-[300px] h-[1px] bg-[#C9A84C] mb-1.5 mx-auto" />
                            <h2 className="text-[#C9A84C] text-lg font-bold tracking-[0.4em] uppercase">
                                of Participation
                            </h2>
                            <div className="w-[300px] h-[1px] bg-[#C9A84C] mt-1.5 mx-auto" />
                        </div>
                    </div>

                    {/* RECIPIENT SECTION - Optimized Space */}
                    <div className="mt-3 w-full text-center">
                        <p className="text-[#555] text-sm italic mb-1">This is to certify that</p>
                        
                        <div className="flex flex-col items-center">
                            <h3 className={`text-[#1a1a1a] font-bold tracking-tight mb-0.5 px-10 ${getNameFontSize(name)}`} style={{ fontFamily: "'Charmonman', cursive" }}>
                                {name}
                            </h3>
                            <div className="w-[60%] h-[1px] bg-[#8B0000] mb-1.5" />
                        </div>

                        <p className="text-[14px] text-gray-700 leading-tight">
                            from <span className="font-bold text-gray-900">{affiliation}</span>
                        </p>
                    </div>

                    {/* PAPER DETAILS SECTION (New) */}
                    <div className="mt-2.5 text-center w-full">
                        <p className="text-gray-500 text-[10px] font-bold tracking-wider uppercase mb-0.5">
                            Paper ID: <span className="text-[#8B0000]">{paperId}</span>
                        </p>
                        <h4 className="text-gray-800 text-lg font-bold italic max-w-4xl mx-auto leading-snug px-12" style={{ fontFamily: "'Quintessential', serif" }}>
                            "{paperTitle}"
                        </h4>
                    </div>

                    {/* BODY TEXT - Optimized Space */}
                    <div className="max-w-4xl mx-auto mt-2.5 text-center">
                        <p className="text-[13px] leading-relaxed text-gray-700 px-6">
                            has successfully participated in the <span className="font-bold text-[#8B0000]">International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure (PECCII) 2026</span> organized by the Department of Electrical and Electronic Engineering, <span className="font-bold">Pabna University of Science and Technology (PUST)</span>, Bangladesh, held on <span className="font-bold">June 17–18, 2026</span>.
                        </p>
                        
                        <p className="mt-1 text-[9px] text-gray-400 font-bold tracking-[0.2em] uppercase">
                            Certificate No: {certificateNo}
                        </p>
                    </div>

                    {/* SIGNATURE SECTION */}
                    <div className="absolute bottom-6 w-full flex justify-between items-end px-20 pb-[45px]">
                        <div className="text-center w-[200px]">
                            <div className="w-full h-[1px] bg-gray-400 mb-2" />
                            <p className="font-bold text-[13px] text-gray-900">Prof. Dr. Md. Anwar Hossain</p>
                            <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest mt-1 leading-tight">General Chair</p>
                        </div>
                        
                        <div className="text-center w-[200px]">
                            <div className="w-full h-[1px] bg-gray-400 mb-2" />
                            <p className="font-bold text-[13px] text-gray-900">Prof. Dr. Md. Najmul Hossain</p>
                            <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest mt-1 leading-tight">Technical Program Chair</p>
                        </div>

                        <div className="text-center w-[200px]">
                            <div className="w-full h-[1px] bg-gray-400 mb-2" />
                            <p className="font-bold text-[13px] text-gray-900">Prof. Dr. Md. Abdur Rahim</p>
                            <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest mt-1 leading-tight">Organizing Secretary</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CONTROL PANEL */}
            <div className="fixed bottom-6 right-6 no-print flex flex-col gap-4">
                <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/20 flex flex-col items-center gap-3">
                    <div className="text-center">
                        <p className="text-[10px] font-black text-[#923330] uppercase tracking-[0.2em]">Batch Certificate Generator</p>
                        <p className="text-[11px] text-emerald-600 font-bold mt-1">
                            {currentIndex + 1} / {tasks.length} Records
                        </p>
                    </div>
                    <div className="flex gap-2 w-full">
                         <button 
                            onClick={() => setCurrentIndex(prev => (prev - 1 + tasks.length) % tasks.length)}
                            className="bg-gray-100 p-2 rounded-xl hover:bg-gray-200 transition-colors"
                        >
                            ←
                        </button>
                        <button 
                            onClick={() => window.print()} 
                            className="flex-grow bg-[#923330] text-white py-3 px-4 rounded-2xl font-bold text-sm hover:bg-[#7a2a28] shadow-lg shadow-[#923330]/20 transition-all"
                        >
                            Print Page
                        </button>
                        <button 
                            onClick={() => setCurrentIndex(prev => (prev + 1) % tasks.length)}
                            className="bg-gray-100 p-2 rounded-xl hover:bg-gray-200 transition-colors"
                        >
                            →
                        </button>
                    </div>
                    <p className="text-[9px] text-gray-400 italic">Paper: {currentTask.paperId}</p>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @import url('https://fonts.googleapis.com/css2?family=Charmonman:wght@400;700&family=Quintessential&display=swap');
                
                @media print {
                    @page {
                        size: 297mm 189.7mm;
                        margin: 0;
                    }
                    body {
                        background: none !important;
                        padding: 0 !important;
                    }
                    .no-print {
                        display: none !important;
                    }
                    div {
                        box-shadow: none !important;
                    }
                }
            ` }} />
        </div>
    );
};

export default CertificateLayout;

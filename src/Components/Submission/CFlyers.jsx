import React, { useState } from "react";
import { Loader2, Download } from "lucide-react";

const CFlyers = () => {
    const [loading, setLoading] = useState(true);
    const [downloading, setDownloading] = useState(false);

    const imageUrl = "https://i.ibb.co.com/8DkPBmg6/Final-v7.png";
    const downloadUrl= "https://i.ibb.co.com/8DkPBmg6/Final-v7.png"
    const fileName = "IEEE-Flyer.jpg";

    // Function to handle download
    const handleDownload = async () => {
        try {
            setDownloading(true);
            const response = await fetch(downloadUrl);
            const blob = await response.blob();

            // Create a temporary link to trigger the download
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Download failed:", error);
        } finally {
            setDownloading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center px-4 md:px-32 py-8">
            {!loading && (
                <button
                    onClick={handleDownload}
                    disabled={downloading}
                    className={`my-6 inline-flex items-center px-6 py-2  font-medium transition-all duration-300 ${downloading
                            ? "bg-gray-400 text-white cursor-not-allowed"
                            : "bg-[#923330] text-white hover:bg-[#781d1a]"
                        }`}
                >
                    {downloading ? (
                        <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Downloading...
                        </>
                    ) : (
                        <>
                            <Download className="w-4 h-4 mr-2" />
                            Download Flyer
                        </>
                    )}
                </button>
            )}
            {/* Loader while image loads */}
            {loading && (
                <div className="flex flex-col items-center justify-center space-y-3 h-[70vh]">
                    <Loader2 className="animate-spin text-blue-500 w-10 h-10" />
                    <p className="text-gray-600 text-sm">Loading flyer, please wait...</p>
                </div>
            )}

            {/* Flyer image */}
            <img
                src={imageUrl}
                alt="Flyer"
                onLoad={() => setLoading(false)}
                className={`transition-opacity duration-500 rounded-lg shadow-lg ${loading ? "opacity-0" : "opacity-100"
                    }`}
            />

            {/* Download button */}

        </div>
    );
};

export default CFlyers;

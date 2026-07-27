import { jsPDF } from "jspdf";

const toBase64 = async (url) => {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
};

export const generateCertificate = async (data) => {
  if (!data) throw new Error("Presentation data required");

  const {
    paperId = "N/A",
    paperTitle = "N/A",
    authors = "N/A",
    conferenceName = "International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure (PECCII) 2026",
    conferenceDate = "June 17-18, 2026",
    organizer = "Pabna University of Science and Technology (PUST)"
  } = data;

  // Landscape orientation for certificate
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;

  // Load Logos
  const pustLogo = await toBase64("https://i.ibb.co/cKCC02YG/pabna-university-of-science-and-technology-275200.png");
  const ieeeLogo = await toBase64("https://i.ibb.co.com/wN9Xm18c/eee.png"); // Using EEE/IEEE logo found in codebase

  // --- Background/Border ---
  doc.setDrawColor(146, 51, 48); // Accent color
  doc.setLineWidth(2);
  doc.rect(5, 5, pageWidth - 10, pageHeight - 10); // Outer border
  doc.setLineWidth(0.5);
  doc.rect(7, 7, pageWidth - 14, pageHeight - 14); // Inner border

  let currentY = 25;

  // --- ROW 1: HEADER (4 Columns) ---
  // Column 1: PUST Logo
  if (pustLogo) {
    doc.addImage(pustLogo, "PNG", margin, currentY, 25, 25);
  }

  // Column 2 & 3: Title
  doc.setFont("times", "bold"); // Times is more "stylish/traditional" for certificates
  doc.setFontSize(36);
  doc.setTextColor(146, 51, 48);
  doc.text("Certificate of Presentation", pageWidth / 2, currentY + 15, { align: "center" });

  // Column 4: IEEE Logo
  if (ieeeLogo) {
    doc.addImage(ieeeLogo, "PNG", pageWidth - margin - 35, currentY, 35, 20);
  }

  currentY += 45;

  // --- ROW 2: DYNAMIC INFO ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(0, 0, 0);
  doc.text(`Paper ID: ${paperId}`, pageWidth / 2, currentY, { align: "center" });

  currentY += 12;
  doc.setFont("times", "italic");
  doc.setFontSize(22);
  const titleLines = doc.splitTextToSize(paperTitle, pageWidth - margin * 4);
  doc.text(titleLines, pageWidth / 2, currentY, { align: "center" });

  currentY += (titleLines.length * 10) + 5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  const authorLines = doc.splitTextToSize(authors, pageWidth - margin * 4);
  doc.text(authorLines, pageWidth / 2, currentY, { align: "center" });

  currentY += (authorLines.length * 8) + 15;

  // --- ROW 3: GENERAL MESSAGE ---
  doc.setFont("times", "normal");
  doc.setFontSize(14);
  const message = `has been successfully presented at ${conferenceName}`;
  doc.text(message, pageWidth / 2, currentY, { align: "center" });

  currentY += 8;
  doc.text(`held on ${conferenceDate}`, pageWidth / 2, currentY, { align: "center" });

  currentY += 12;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`Organized by: ${organizer}`, pageWidth / 2, currentY, { align: "center" });

  // --- ROW 4: SIGNATURES ---
  const sigY = pageHeight - 40;
  const sigWidth = 50;
  const spacing = (pageWidth - margin * 2 - sigWidth * 3) / 2;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  // General Chair
  doc.line(margin, sigY, margin + sigWidth, sigY);
  doc.text("General Chair", margin + sigWidth / 2, sigY + 5, { align: "center" });

  // Technical Chair
  const techX = margin + sigWidth + spacing;
  doc.line(techX, sigY, techX + sigWidth, sigY);
  doc.text("Technical Chair", techX + sigWidth / 2, sigY + 5, { align: "center" });

  // Organizing Chair
  const orgX = pageWidth - margin - sigWidth;
  doc.line(orgX, sigY, orgX + sigWidth, sigY);
  doc.text("Organizing Chair", orgX + sigWidth / 2, sigY + 5, { align: "center" });

  const filename = `Certificate-${paperId}.pdf`;
  doc.save(filename);
  return filename;
};

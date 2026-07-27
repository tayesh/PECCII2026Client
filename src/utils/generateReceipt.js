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

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatCurrency = (amount, currency) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency || "BDT",
  }).format(Number(amount) || 0);

// WRAP + AUTO HEIGHT
const addWrappedField = (
  doc,
  label,
  value,
  labelX,
  valueX,
  y,
  maxWidth,
  lineHeight = 6
) => {
  // If value is missing or effectively empty, don't render anything and return current Y
  if (!value || String(value).trim().toUpperCase() === "N/A" || String(value).trim() === "") {
    return y;
  }

  doc.text(label + ":", labelX, y);

  const lines = doc.splitTextToSize(String(value), maxWidth);
  doc.text(lines, valueX, y);

  return y + lines.length * lineHeight + 2; // Added a small spacing buffer
};

export const generateReceipt = async (data) => {
  if (!data) throw new Error("Registration data required");

  const doc = new jsPDF({ unit: "mm", format: "a4", compress: false });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 25;
  const contentWidth = pageWidth - margin * 2;

  const accent = [146, 51, 48];

  const {
    transactionId = `TXN-${Date.now()}`,
    confirmedAt,
    createdAt,
    fullName = "N/A",
    email = "N/A",
    mobile = "N/A",
    affiliation = "N/A",
    presenterName,
    presenterEmail,
    presenterMobile,
    paperId = "N/A",
    paperTitle = "N/A",
    category = "N/A",
    amount = 0,
    currency = "BDT",
    additionalPapers = 0,
    presentationMode = "N/A",
    address = "N/A",
    city = "",
    state = "",
    country = "",
    zip = "",
  } = data;

  const paymentDate = formatDate(confirmedAt || createdAt);
  const fullAddress = `${address}${city ? ", " + city : ""}${state ? ", " + state : ""}${zip ? " - " + zip : ""}${country ? ", " + country : ""}`;

  const logo = await toBase64("https://i.ibb.co/S4K1gzMn/peccii.png");

  let y = 25;

  // HEADER
  if (logo) doc.addImage(logo, "PNG", margin, y - 10, 20, 20);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("PECCII 2026", margin + 28, y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const headerLines = doc.splitTextToSize(
    "International Conference on Power, Electronics, Communications, Computing & Intelligent Infrastructure",
    contentWidth - 30
  );
  doc.text(headerLines, margin + 28, y + 6);

  doc.setDrawColor(...accent);
  doc.setLineWidth(0.8);
  doc.line(margin, y + 14, pageWidth - margin, y + 14);

  y += 28;

  // TITLE
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("PAYMENT RECEIPT", pageWidth / 2, y, { align: "center" });

  y += 15;

  // META
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);

  y = addWrappedField(
    doc,
    "Receipt Number",
    transactionId,
    margin,
    margin + 40,
    y,
    50
  );

  y = addWrappedField(
    doc,
    "Payment Date",
    paymentDate,
    margin,
    margin + 40,
    y,
    60
  );

  y += 10;

  // DETAILS SECTION
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Registration Details", margin, y);

  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);

  const columnGap = 10;
  const colWidth = contentWidth / 2 - columnGap;

  let leftY = y;
  let rightY = y;

  const leftFields = [
    ["Full Name", fullName],
    ["Email", email],
    ["Mobile", mobile],
    ["Affiliation", affiliation],
  ];

  const rightFields = [
    ["Category", category],
    ["Paper ID", paperId],
    ["Additional Papers", additionalPapers],
    ["Presentation Mode", presentationMode],
  ];

  leftFields.forEach(([label, value]) => {
    leftY = addWrappedField(
      doc,
      label,
      value,
      margin,
      margin + 35,
      leftY,
      colWidth - 35
    );
    leftY += 2;
  });

  rightFields.forEach(([label, value]) => {
    rightY = addWrappedField(
      doc,
      label,
      value,
      margin + colWidth + columnGap,
      margin + colWidth + columnGap + 35,
      rightY,
      colWidth - 35
    );
    rightY += 2;
  });

  y = Math.max(leftY, rightY) + 5;

  // PAPER TITLE (FULL WIDTH WRAP)
  y = addWrappedField(
    doc,
    "Paper Title",
    paperTitle,
    margin,
    margin + 35,
    y,
    contentWidth - 35
  );

  y += 2;

  // ADDRESS (FULL WIDTH WRAP)
  y = addWrappedField(
    doc,
    "Contact Address",
    fullAddress,
    margin,
    margin + 35,
    y,
    contentWidth - 35
  );

  y += 5;

  // PRESENTER INFO (If exists)
  if (presenterName) {
    y += 5;
    doc.setFont("helvetica", "bold");
    doc.text("Presenter Information", margin, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    y = addWrappedField(doc, "Name", presenterName, margin, margin + 35, y, contentWidth - 35);
    y = addWrappedField(doc, "Email", presenterEmail, margin, margin + 35, y, contentWidth - 35);
    y = addWrappedField(doc, "Mobile", presenterMobile, margin, margin + 35, y, contentWidth - 35);
  }

  y += 10;

  // AMOUNT SECTION
  doc.setDrawColor(...accent);
  doc.setLineWidth(0.8);
  doc.line(margin, y, pageWidth - margin, y);

  y += 12;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Total Amount Paid", margin, y);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(
    formatCurrency(amount, currency),
    pageWidth - margin,
    y,
    { align: "right" }
  );

  // FOOTER
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(120, 120, 120);

  doc.text(
    "This is a computer-generated receipt and does not require a signature.",
    pageWidth / 2,
    pageHeight - 20,
    { align: "center" }
  );

  doc.text(
    "www.peccii2026.org | info@peccii2026.org",
    pageWidth / 2,
    pageHeight - 14,
    { align: "center" }
  );

  const safeTxnId = transactionId.replace(/[^a-zA-Z0-9]/g, "-");
  const filename = `PECCII-2026-Receipt-${safeTxnId}.pdf`;

  doc.save(filename);
  return filename;
};
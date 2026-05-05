import 'jspdf-autotable';

// Define your app's brand colors
const brandColor = '#4F46E5'; // Indigo-600
const lightColor = '#F3F4F6'; // Gray-100
const textColor = '#111827'; // Gray-900
const subtleTextColor = '#6B7280'; // Gray-500

/**
 * Generates a standard header for all PDFs
 * @param {jsPDF} doc The jsPDF document instance
 * @param {string} title The title of the document
 */
export const generatePdfHeader = (doc, title) => {
  // Add header rectangle
  doc.setFillColor(brandColor);
  doc.rect(0, 0, doc.internal.pageSize.getWidth(), 25, 'F');

  // Add "invoicify now" title
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor('#FFFFFF');
  doc.text('invoicify now', 20, 17);

  // Add document title
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(textColor);
  doc.text(title, 20, 45);
};

/**
 * Generates a standard footer for all PDFs
 * @param {jsPDF} doc The jsPDF document instance
 */
export const generatePdfFooter = (doc) => {
  const pageCount = doc.internal.getNumberOfPages();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(subtleTextColor);

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    const pageText = `Page ${i} of ${pageCount}`;
    // Center the page number
    doc.text(pageText, pageWidth / 2, pageHeight - 10, { align: 'center' });
  }
};

/**
 * Returns a standard style object for autoTable
 */
export const getTableStyles = (startY = 70) => {
  return {
    startY: startY,
    headStyles: {
      fillColor: brandColor,
      textColor: '#FFFFFF',
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: lightColor,
    },
  };
};

/**
 * A helper function to format currency
 */
export const formatCurrency = (amount) => {
  // FIX: Handle undefined or NaN values by defaulting to 0
  if (typeof amount !== 'number' || isNaN(amount)) {
    amount = 0;
  }
  
  // Use style 'decimal' and prepend "Rs. "
  const numberFormat = new Intl.NumberFormat('en-IN', {
    style: 'decimal',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  
  return `Rs. ${numberFormat}`;
};
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async (elementId: string, filename: string) => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      console.error('Element not found:', elementId);
      alert('Receipt element not found. Please try again.');
      return false;
    }

    // Temporarily show the element if it's hidden
    const originalDisplay = element.style.display;
    const originalVisibility = element.style.visibility;
    element.style.display = 'block';
    element.style.visibility = 'visible';
    
    // Wait for element to be fully rendered
    await new Promise(resolve => setTimeout(resolve, 100));

    // Create canvas from the element
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      width: 300, // 80mm in pixels
      height: element.scrollHeight,
      logging: false,
      removeContainer: false
    });

    // Restore original display
    element.style.display = originalDisplay;
    element.style.visibility = originalVisibility;

    // Create PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: [80, Math.ceil(canvas.height * 0.26)] // Convert pixels to mm
    });

    const pdfHeight = Math.ceil(canvas.height * 0.26);
    pdf.addImage(imgData, 'PNG', 0, 0, 80, pdfHeight);
    
    // Download the PDF
    pdf.save(filename);
    
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert(`Error generating PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
    return false;
  }
};

export const printReceipt = (elementId: string) => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Element not found');
    }

    // Get the receipt content
    const receiptContent = element.innerHTML;
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      throw new Error('Could not open print window');
    }

    // Create the print document
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Receipt</title>
          <style>
            @page {
              size: 80mm auto;
              margin: 0;
            }
            
            body {
              margin: 0;
              padding: 3mm;
              font-family: 'Courier New', monospace;
              font-size: 11px;
              line-height: 1.2;
              color: black;
              background: white;
              width: 74mm;
            }
            
            .thermal-receipt {
              width: 100%;
              max-width: 74mm;
            }
            
            .thermal-receipt .receipt-header {
              text-align: center;
              border-bottom: 1px dashed black;
              padding-bottom: 2mm;
              margin-bottom: 2mm;
            }
            
            .thermal-receipt h1 {
              font-size: 13px;
              font-weight: bold;
              margin: 0 0 1mm 0;
              text-transform: uppercase;
              text-align: center;
            }
            
            .thermal-receipt h2 {
              font-size: 12px;
              font-weight: bold;
              margin: 1mm 0;
              text-align: center;
              text-transform: uppercase;
            }
            
            .thermal-receipt h3 {
              font-size: 11px;
              font-weight: bold;
              margin: 1mm 0;
              text-align: center;
              text-transform: uppercase;
            }
            
            .thermal-receipt p {
              margin: 1mm 0;
              font-size: 10px;
            }
            
            .thermal-receipt .receipt-items {
              border-top: 1px dashed black;
              border-bottom: 1px dashed black;
              padding: 1mm 0;
              margin: 2mm 0;
            }
            
            .thermal-receipt .receipt-footer {
              text-align: center;
              margin-top: 2mm;
              font-size: 9px;
            }
            
            .thermal-receipt .divider {
              border-top: 1px dashed black;
              margin: 1mm 0;
              height: 0;
            }
            
            .thermal-receipt .text-center {
              text-align: center;
            }
            
            .thermal-receipt .text-xs {
              font-size: 9px;
            }
            
            .thermal-receipt .text-sm {
              font-size: 10px;
            }
            
            .thermal-receipt .text-base {
              font-size: 11px;
            }
            
            .thermal-receipt .text-lg {
              font-size: 12px;
            }
            
            .thermal-receipt .font-bold {
              font-weight: bold;
            }
            
            .thermal-receipt .uppercase {
              text-transform: uppercase;
            }
            
            .thermal-receipt .flex {
              display: flex;
            }
            
            .thermal-receipt .justify-between {
              justify-content: space-between;
            }
            
            .thermal-receipt .space-y-1 > * + * {
              margin-top: 1mm;
            }
            
            .thermal-receipt .mt-1 {
              margin-top: 1mm;
            }
            
            .thermal-receipt .mt-2 {
              margin-top: 2mm;
            }
            
            .thermal-receipt .mt-3 {
              margin-top: 3mm;
            }
            
            .thermal-receipt .mb-1 {
              margin-bottom: 1mm;
            }
            
            .thermal-receipt .mb-2 {
              margin-bottom: 2mm;
            }
            
            .thermal-receipt .py-1 {
              padding-top: 1mm;
              padding-bottom: 1mm;
            }
            
            .thermal-receipt .receipt-details,
            .thermal-receipt .receipt-items,
            .thermal-receipt .receipt-footer {
              margin: 2mm 0;
            }
            
            * {
              background: white !important;
              color: black !important;
              box-shadow: none !important;
              border-radius: 0 !important;
            }
          </style>
        </head>
        <body>
          ${receiptContent}
        </body>
      </html>
    `);
    
    printWindow.document.close();
    
    // Wait for content to load then print
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
        setTimeout(() => printWindow.close(), 1000);
      }, 250);
    };
    
    return true;
  } catch (error) {
    console.error('Error printing receipt:', error);
    alert('Error printing receipt. Please try again.');
    return false;
  }
};
import { toast } from "react-toastify";
import type { PDFInfo } from "../../../types/interfaces";

function downloadPDF({ fileName, pdfBase64 }: PDFInfo) {
    const link = document.createElement('a');

    try {
        link.href = `data:application/pdf;base64,${pdfBase64}`;
        link.download = fileName;
        link.click();
        link.remove();

        toast.success('Invoice was downloaded. Check your downloads folder.');
    } catch (err) {
        console.error('Error in downloadPDF function: ', err);

        toast.error('Could not download PDF. Please try again or contact support.');
    }

}

export { downloadPDF }
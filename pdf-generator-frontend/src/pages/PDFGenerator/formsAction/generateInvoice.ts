import { toast, type Id } from "react-toastify";
import { toastUpdate } from "../../../utils";
import type { PDFInfo } from "../../../types/interfaces";
import { postGenerateInvoice } from "../../../api";
import type { GenerateInvoiceResponse } from "../../../api/apiSchemas";
import { ToastStatus, type InvoiceTemplate } from "../../../types/enums";

async function generateInvoice<FormDataT>(invoiceTemplate: InvoiceTemplate, formData: FormDataT): Promise<PDFInfo> {
    const toastId: Id = toast.loading('Generating invoice. Please wait...');

    try {
        const json: GenerateInvoiceResponse = await postGenerateInvoice({ invoiceTemplate, data: formData });

        if (json.ok) {
            toastUpdate({ toastId, text: 'Invoice was generated successfully!', status: ToastStatus.Success });
        } else {
            toastUpdate({ toastId, text: `Could not generate invoice: ${json.message || 'Unknown error.'}`, status: ToastStatus.Error });
            throw new Error(json.message || 'Unknown error.');
        }

        const pdfInfo: PDFInfo = { fileName: json.fileName, pdfBase64: json.pdfBase64 };

        return pdfInfo;
    } catch (err) {
        console.error('Error in generateInvoice function: ', err);
        toastUpdate({ toastId, text: 'Unexpected error: invoice was not generated. Please try again.', status: ToastStatus.Error });
        throw err;
    }
}

export { generateInvoice }
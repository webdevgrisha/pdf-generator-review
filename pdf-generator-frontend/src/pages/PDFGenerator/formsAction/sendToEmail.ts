import { toast } from "react-toastify";
import { postSendInvoiceToEmail } from "../../../api";
import type { PDFInfo } from "../../../types/interfaces";
import type { ApiResponse } from "../../../api/apiSchemas";
import { toastUpdate } from "../../../utils";
import { ToastStatus } from "../../../types/enums";

async function sendToEmail(pdfInfo: PDFInfo) {
    const toastId = toast.loading('Sending invoice by email...');

    try {
        const json: ApiResponse = await postSendInvoiceToEmail(pdfInfo);

        if (json.ok) {
            toastUpdate({ toastId, text: json.message || 'Invoice sent successfully!', status: ToastStatus.Success });
        } else {
            toastUpdate({ toastId, text: json.message || 'Failed to send invoice by email.', status: ToastStatus.Error });
        }
    } catch (err) {
        console.error('Error in sendToEmail function', err);

        toastUpdate({ toastId, text: "An error occurred while sending the invoice by email.", status: ToastStatus.Error });
    }

}

export {
    sendToEmail
}
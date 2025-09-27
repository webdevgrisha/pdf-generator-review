import { NextFunction, Request, Response } from "express";
import { sendEmailService } from "../../services/sendEmail/sendMail.service.js";
import { EmailSendError } from "../../errors/EmailSendError.js";

async function sendInvoiceByEmailController(req: Request, res: Response, next: NextFunction) {
    const { fileName } = req.body;

    try {
        if (!fileName) {
            throw new EmailSendError("FileName didn't exist");
        }

        const pdfBuffer = req.pdfBuffer!;

        await sendEmailService(fileName, pdfBuffer);

        res.status(200).json({ ok: true, message: "Mail successfully send" })
    } catch (err) {
        console.error(`Error in sendInvoiceByEmail controller (invoiceNum: ${fileName}):`, err);
        next(err);
    }
}

export {
    sendInvoiceByEmailController
}
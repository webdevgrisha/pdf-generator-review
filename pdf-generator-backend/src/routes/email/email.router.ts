import { Router } from "express";
import { requireAuth } from "../../middleware/auth/requireAuth.js";
import { sendInvoiceByEmailController } from "../../controllers/sendEmail/sendInvoiceByEmail.controller.js";
import { ensurePDFType, uploadPDF } from "../../middleware/email/index.js";

const emailSendRouter = Router();

emailSendRouter.use(requireAuth);

emailSendRouter.post('/', uploadPDF, ensurePDFType, sendInvoiceByEmailController);

export {
    emailSendRouter
}
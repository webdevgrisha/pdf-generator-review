import { NextFunction, Request, Response } from 'express';
import { getTemplatePath, normalizeFormDataBrothers } from '../../utils/pdf/index.js';
import { BrothersFormData } from '../../schemas/pdf/brothers/interfaces.js';
import { TemplateData } from '../../schemas/pdf/common/types.js';
import { createInvoicePDFService, removePDFMetadataService } from '../../services/pdf/index.js';

async function generateBrothersInvoiceController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const formData = req.body as BrothersFormData;
    const templateData: TemplateData = normalizeFormDataBrothers(formData);
    const templatePath: string = getTemplatePath({
      company: 'brothers',
      paymentsCount: formData.payments.length,
      invoiceType: formData.invoiceType,
    });

    const pdfBuffer: Uint8Array<ArrayBufferLike> = await createInvoicePDFService(
      templatePath,
      templateData,
    );

    const cleanedPDF = await removePDFMetadataService(pdfBuffer);

    res.json({
      ok: true,
      message: 'Invoice successfully created !',
      fileName: `${formData.invoiceNum}`,
      pdfBase64: Buffer.from(cleanedPDF).toString('base64'),
    });
  } catch (err) {
    console.error('Failed to generate brothers invoice PDF:', err);
    next(err);
  }
}

export { generateBrothersInvoiceController };

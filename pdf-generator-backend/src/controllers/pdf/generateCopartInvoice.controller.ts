import { NextFunction, Request, Response } from 'express';
import { CopartFormData } from '../../schemas/pdf/copart/interfaces.js';
import { TemplateData } from '../../schemas/pdf/common/types.js';
import { normalizeFormDataCopart } from '../../utils/pdf/normalizeFormData.js';
import { getTemplatePath } from '../../utils/pdf/createTemplatePath.js';
import { createInvoicePDFService, removePDFMetadataService } from '../../services/pdf/index.js';

async function generateCopartInvoiceController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const formData = req.body as CopartFormData;
    const templateData: TemplateData = normalizeFormDataCopart(formData);
    const templatePath: string = getTemplatePath({
      company: 'copart',
      paymentsCount: formData.payments.length,
    });

    const pdfBuffer: Uint8Array<ArrayBufferLike> = await createInvoicePDFService(
      templatePath,
      templateData,
    );

    const cleanedPDF = await removePDFMetadataService(pdfBuffer);

    res.json({
      ok: true,
      fileName: `${formData.invoiceNum}`,
      pdfBase64: Buffer.from(cleanedPDF).toString('base64'),
    });
  } catch (err) {
    console.error('Failed to generate copart invoice PDF:', err);
    next(err);
  }
}

export { generateCopartInvoiceController };

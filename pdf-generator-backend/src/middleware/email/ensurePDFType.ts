import { Request, Response, NextFunction } from 'express';
import { fileTypeFromBuffer } from 'file-type';
import { EmailSendError } from '../../errors/EmailSendError.js';

async function ensurePDFType(req: Request, res: Response, next: NextFunction) {
  try {
    const pdfBuffer = req.pdfBuffer!;
    const maxSize = 10 * 1024 * 1024; // 10 MB

    if (pdfBuffer.length > maxSize) {
      console.error('PDF file size exceeds 10MB.');
      return next(new EmailSendError('PDF file size exceeds 10MB.'));
    }

    const ft = await fileTypeFromBuffer(pdfBuffer);

    if (!ft) {
      console.error('Unknown file format.');
      return next(new EmailSendError('Unknown file format.'));
    }

    if (ft.ext !== 'pdf') {
      console.error('Uploaded file is not a valid PDF.');
      return next(new EmailSendError('Uploaded file is not a valid PDF.'));
    }

    next();
  } catch (err) {
    console.error('Error in ensurePdfType middleware:', err);
    next(err);
  }
}

export { ensurePDFType };

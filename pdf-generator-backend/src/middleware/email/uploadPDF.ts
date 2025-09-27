import type { Request, Response, NextFunction } from 'express';
import { EmailSendError } from '../../errors/EmailSendError.js';

function uploadPDF(req: Request, res: Response, next: NextFunction) {
  try {
    const { pdfBase64 } = req.body;

    if (!pdfBase64) {
      return next(new EmailSendError('No PDF data provided'));
    }

    req.pdfBuffer = Buffer.from(pdfBase64, 'base64');
    next();
  } catch (err) {
    console.error('Error in uploadPDF middleware:', err);
    next(new EmailSendError('Failed to process PDF'));
  }

}

export { uploadPDF };

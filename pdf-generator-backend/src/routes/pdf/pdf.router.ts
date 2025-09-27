import express from 'express';
import { Router } from 'express';
import path from 'path';
import { securityHeaders, requireAuth } from '../../middleware/auth/index.js';
import { validateBrothers, validateCopart } from '../../middleware/pdf/index.js';
import { generateBrothersInvoiceController, generateCopartInvoiceController } from '../../controllers/pdf/index.js';

const pdfRouter = Router();

pdfRouter.use(requireAuth);

pdfRouter.use(securityHeaders, express.static(path.resolve('static/pdf-generator')));

pdfRouter.post('/brothers', validateBrothers, generateBrothersInvoiceController);
pdfRouter.post('/copart', validateCopart, generateCopartInvoiceController);

export { pdfRouter };

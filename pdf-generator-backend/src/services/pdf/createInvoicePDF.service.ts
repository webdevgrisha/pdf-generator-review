import { PDFDocument } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { readFile } from 'fs/promises';
import { TemplateData } from '../../schemas/pdf/common/types.js';
import { PDFCreateError } from '../../errors/index.js';
import path from 'path';

const boldFontField = ['member', 'lotNum'];

async function createInvoicePDFService(templatePath: string, templateData: TemplateData): Promise<Uint8Array<ArrayBufferLike>> {
    try {
        let pdfBytes = await readFile(templatePath);
        const pdf = await PDFDocument.load(pdfBytes);

        pdf.registerFontkit(fontkit);

        const dejavuRegularBytes = await readFile(path.resolve('static/fonts/DejaVuSans.ttf'));
        const dejavuBoldBytes = await readFile(path.resolve('static/fonts/DejaVuSans-Bold.ttf'));
        const dejavuRegular = await pdf.embedFont(dejavuRegularBytes, { subset: true });
        const dejavuBold = await pdf.embedFont(dejavuBoldBytes, { subset: true });


        const form = pdf.getForm();

        form.updateFieldAppearances(dejavuRegular);

        for (let [key, value] of Object.entries(templateData)) {
            try {
                const field = form.getTextField(key);
                field.setText(value ?? '');

                field.updateAppearances(
                    boldFontField.includes(key) ? dejavuBold : dejavuRegular
                );

            } catch {
                console.warn(`No text field ${key}`);
            }
        }

        form.flatten();

        const invoicePDF = await pdf.save();

        return invoicePDF;
    } catch (err) {
        console.error('Error in createInvoicePDF service: ', err);

        throw new PDFCreateError(`Failed to create invoice PDF: ${(err as Error).message})`);
    }
}

export { createInvoicePDFService };

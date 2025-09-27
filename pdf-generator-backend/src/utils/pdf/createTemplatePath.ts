import path from 'path';
import { InvoiceType } from '../../schemas/pdf/brothers/types.js';

interface GetTemplatePathProps {
    company: 'brothers' | 'copart';
    paymentsCount: number;
    invoiceType?: InvoiceType;
}

function getTemplatePath({ company, paymentsCount, invoiceType }: GetTemplatePathProps): string {
    let pathConfig: string[] = [];

    if (company === 'brothers') {
        pathConfig = [
            'brothers',
            invoiceType as string,
            `brothers-${invoiceType}-${paymentsCount}.pdf`,
        ];
    } else {
        pathConfig = ['copart', 'copart.pdf'];
    }

    return path.join(process.cwd(), 'src', 'pdfTemplates', ...pathConfig);
}

export { getTemplatePath };

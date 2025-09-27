interface PaymentInfo {
    purpose: string;
    price: number | null;
}

interface PDFInfo {
    fileName: string;
    pdfBase64: string;
}

export type {
    PaymentInfo,
    PDFInfo
}
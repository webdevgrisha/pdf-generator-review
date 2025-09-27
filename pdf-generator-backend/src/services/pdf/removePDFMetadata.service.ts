import { PDFDocument } from "pdf-lib";

async function removePDFMetadataService(
    pdfBuffer: Uint8Array
): Promise<Uint8Array> {
    try {
        const pdf = await PDFDocument.load(pdfBuffer);

        pdf.setTitle('');
        pdf.setAuthor('');
        pdf.setSubject('');
        pdf.setKeywords([]);
        pdf.setCreator('');
        pdf.setProducer('');
        pdf.setCreationDate(new Date());
        pdf.setModificationDate(new Date());

        const cleanedPDF = await pdf.save();
        return cleanedPDF;
    } catch (err) {
        console.error('Error in removePDFMetadata service: ', err);
        throw new Error(`Failed to remove PDF metadata: ${(err as Error).message}`);
    }
}


export { removePDFMetadataService };
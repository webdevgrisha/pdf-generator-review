function generateInvoiceNumber() {
    return Math.floor(Date.now() / 1000).toString();
}

export { generateInvoiceNumber }
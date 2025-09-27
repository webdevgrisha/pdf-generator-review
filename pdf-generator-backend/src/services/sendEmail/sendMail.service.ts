import nodemailer, { SentMessageInfo, Transporter } from "nodemailer"
import { emailConfig } from "../../config/email.js"
import SMTPTransport from "nodemailer/lib/smtp-transport/index.js";
import { EmailSendError } from "../../errors/index.js";

const transporter: Transporter<SentMessageInfo> = nodemailer.createTransport({
    host: emailConfig.smtpHost,
    port: emailConfig.smtpPort,
    secure: emailConfig.smtpSecure,
    auth: {
        user: emailConfig.smtpUser,
        pass: emailConfig.smtpPass
    }
} as SMTPTransport.Options);


async function sendEmailService(invoiceNum: string, pdfBuffer: Buffer<ArrayBuffer>): Promise<SentMessageInfo> {
    try {
        const info = await transporter.sendMail({
            from: `"Invoice" <${emailConfig.smtpUser}>`,
            to: emailConfig.receiver,
            subject: `Invoice ${invoiceNum}`,
            text: `Hello,

Please find attached invoice ${invoiceNum} in PDF format.

Best regards,
Your Team`,
            html: `
  <p>Hello,</p>
  <p>Please find attached invoice <strong>${invoiceNum}</strong> in PDF format.</p>
  <p>Best regards,<br/>Your Team</p>
`,
            attachments: [
                {
                    filename: `${invoiceNum}.pdf`,
                    content: pdfBuffer,
                    contentType: "application/pdf",
                    contentDisposition: "attachment",
                }
            ],
        })

        return info;
    } catch (err) {
        console.error('Error in sendEmail service ', err);

        throw new EmailSendError(`Failed to send email: ${(err as Error).message}`);
    }
}

export { sendEmailService }
const emailConfig = {
  smtpHost: process.env.SMTP_HOST,
  smtpPort: Number(process.env.SMTP_PORT),
  smtpSecure: false,
  smtpUser: process.env.SMTP_USER,
  smtpPass: process.env.SMTP_PASS,
  receiver: process.env.RECEIVER,
};

export { emailConfig };
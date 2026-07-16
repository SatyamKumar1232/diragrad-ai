const nodemailer = require("nodemailer");

// Configure once, reuse across the app.
// Works with Gmail (with an App Password), SendGrid, Mailtrap, etc. via SMTP.
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * Sends an email.
 * @param {{ to: string, subject: string, html: string }} options
 */
const sendEmail = async ({ to, subject, html }) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html,
  });
};

const verificationEmailTemplate = (name, verifyUrl) => `
  <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
    <h2 style="color:#6C4CF5;">Welcome to Diragrad, ${name} 👋</h2>
    <p>Verify your email to activate your AI Career OS account.</p>
    <a href="${verifyUrl}" style="display:inline-block;padding:12px 24px;background:linear-gradient(90deg,#6C4CF5,#A855F7);color:#fff;text-decoration:none;border-radius:10px;">Verify Email</a>
    <p style="color:#64748b;font-size:13px;margin-top:16px;">This link expires in 24 hours. If you didn't create this account, ignore this email.</p>
  </div>
`;

const resetPasswordEmailTemplate = (name, resetUrl) => `
  <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
    <h2 style="color:#6C4CF5;">Reset your password</h2>
    <p>Hi ${name}, click below to reset your Diragrad password.</p>
    <a href="${resetUrl}" style="display:inline-block;padding:12px 24px;background:linear-gradient(90deg,#6C4CF5,#A855F7);color:#fff;text-decoration:none;border-radius:10px;">Reset Password</a>
    <p style="color:#64748b;font-size:13px;margin-top:16px;">This link expires in 1 hour. If you didn't request this, ignore this email.</p>
  </div>
`;

module.exports = { sendEmail, verificationEmailTemplate, resetPasswordEmailTemplate };

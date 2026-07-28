const transporter = require('../config/nodemailer');

// Generic transactional email sender used across the app (registration,
// booking confirmations, receipts, password resets).
const sendEmail = async ({ to, subject, html }) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });
  } catch (error) {
    // Email failures should never crash the request that triggered them.
    console.error('Email send failed:', error.message);
  }
};

module.exports = sendEmail;

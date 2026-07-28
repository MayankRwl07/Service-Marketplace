const registrationEmail = (name) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
    <h2>Welcome to ServiceHub, ${name}!</h2>
    <p>Your account has been created successfully. Start exploring trusted local services near you.</p>
  </div>
`;

const bookingConfirmationEmail = (name, serviceTitle, bookingDate) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
    <h2>Booking Confirmed</h2>
    <p>Hi ${name}, your booking for <strong>${serviceTitle}</strong> on ${new Date(
  bookingDate
).toLocaleString()} has been confirmed.</p>
  </div>
`;

const paymentReceiptEmail = (name, amount, orderId) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
    <h2>Payment Receipt</h2>
    <p>Hi ${name}, we received your payment of $${amount.toFixed(2)} for order #${orderId}.</p>
  </div>
`;

const forgotPasswordEmail = (name, resetUrl) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
    <h2>Password Reset Request</h2>
    <p>Hi ${name}, click the link below to reset your password. This link expires in 15 minutes.</p>
    <a href="${resetUrl}">${resetUrl}</a>
  </div>
`;

module.exports = { registrationEmail, bookingConfirmationEmail, paymentReceiptEmail, forgotPasswordEmail };

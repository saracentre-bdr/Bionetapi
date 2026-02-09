// utils/mailer.js
const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "",       // ✅ your Gmail
    pass: "",          // ✅ use App Password if 2FA enabled
  },
});

// Function to send email
const sendEmail = async (to, subject, text) => {
  await transporter.sendMail({
    from: "",
    to,
    subject,
    text,
  });
};

module.exports = { sendEmail };
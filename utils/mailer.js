// utils/mailer.js
const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "rajeevtruba@gmail.com",       // ✅ your Gmail
    pass: "jsplbisunpura",          // ✅ use App Password if 2FA enabled
  },
});

// Function to send email
const sendEmail = async (to, subject, text) => {
  await transporter.sendMail({
    from: "rajeevtruba@gmail.com",
    to,
    subject,
    text,
  });
};

module.exports = { sendEmail };
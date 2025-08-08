// utils/mailer.js
require('dotenv').config(); // ✅ Load .env here

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendVerificationEmail(to, code) {
  await transporter.sendMail({
    from: `"Drive Clone" <${process.env.EMAIL_USER}>`,
    to,
    subject: '🔐 Your Verification Code',
    html: `<h3>Your code is: <span style="color:blue">${code}</span></h3><p>This code expires in 5 minutes.</p>`
  });
}

transporter.verify((error, success) => {
  if (error) {
    console.log("Email setup error:", error);
  } else {
    console.log("Email setup success!");
  }
});

console.log("ENV Email:", process.env.EMAIL_USER);
console.log("ENV Pass:", process.env.EMAIL_PASS ? "Loaded" : "Missing");

module.exports = sendVerificationEmail;

const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendEmail({to, subject, html}) {
  const info = await transporter.sendMail({
    from: `"Pizza App" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html
  });
  return info;
}

module.exports = sendEmail;

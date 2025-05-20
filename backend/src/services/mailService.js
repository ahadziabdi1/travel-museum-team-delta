import nodemailer from 'nodemailer';
import config from '../config/config.js';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: config.smtpHost,
  port: config.smtpPort,
  auth: {
    user: config.smtpUser,
    pass: config.smtpPass
  }
});

export const sendMail = async (to, subject, text) => {
  const mailOptions = {
    from: '"Travel Museum" <travel_museum@gmail.com>',
    to,
    subject,
    html: text // can be HTML or plain text
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
  } catch (err) {
    console.error('Error sending email:', err);
    console.log('SMTP credentials:', config.smtpUser, config.smtpPass);
    throw new Error('Email send failed');
  }
};


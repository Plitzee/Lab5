const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// Configure email transporter
// Note: Use your own email credentials or use a service like Gmail, SendGrid, etc.
const transporter = nodemailer.createTransport({
  service: 'gmail', // or 'smtp.gmail.com'
  auth: {
    user: 'your-email@gmail.com', // Replace with your email
    pass: 'your-app-password' // Replace with your app password (not regular password)
  }
  // Alternative configuration for other SMTP servers:
  // host: 'smtp.example.com',
  // port: 587,
  // secure: false,
  // auth: {
  //   user: 'your-email@example.com',
  //   pass: 'your-password'
  // }
});

// POST send email
router.post('/send', async (req, res) => {
  try {
    const { email, subject, content } = req.body;
    
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email address is required'
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address format'
      });
    }
    
    const mailOptions = {
      from: 'your-email@gmail.com', // Replace with your email
      to: email,
      subject: subject || 'Hello from Lab5_Ex1',
      text: content || 'This is a test email from Lab5 Exercise 1.',
      html: `<div style="font-family: Arial, sans-serif; padding: 20px;">
               <h2 style="color: #4CAF50;">Hello!</h2>
               <p>${content || 'This is a test email from Lab5 Exercise 1.'}</p>
               <hr>
               <p style="color: #666; font-size: 12px;">Sent from Lab5_Ex1 API</p>
             </div>`
    };
    
    const info = await transporter.sendMail(mailOptions);
    
    res.json({
      success: true,
      message: 'Email sent successfully',
      data: {
        messageId: info.messageId,
        recipient: email,
        subject: mailOptions.subject,
        sentAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending email',
      error: error.message,
      details: 'Please make sure to configure your email credentials in routes/email.js'
    });
  }
});

// POST send email (alternative endpoint with more options)
router.post('/send-detailed', async (req, res) => {
  try {
    const { to, subject, text, html, cc, bcc } = req.body;
    
    if (!to) {
      return res.status(400).json({
        success: false,
        message: 'Recipient email address is required'
      });
    }
    
    const mailOptions = {
      from: 'your-email@gmail.com',
      to,
      subject: subject || 'No Subject',
      text: text || '',
      html: html || text || '',
      cc: cc || [],
      bcc: bcc || []
    };
    
    const info = await transporter.sendMail(mailOptions);
    
    res.json({
      success: true,
      message: 'Email sent successfully',
      data: {
        messageId: info.messageId,
        recipients: {
          to,
          cc: cc || [],
          bcc: bcc || []
        },
        subject: mailOptions.subject,
        sentAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending email',
      error: error.message
    });
  }
});

module.exports = router;

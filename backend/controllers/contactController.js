const { validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const transporter = require('../config/mailer');

// POST /api/contact
const submitContact = async (req, res) => {
  // Validate input
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, message } = req.body;

  try {
    // Save to DB
    const contact = await Contact.create({ name, email, message });

    // Send email notification (optional)
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `New Contact Message from ${name}`,
        html: `
          <h2>New Portfolio Contact</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
      };

      await transporter.sendMail(mailOptions);
    } catch (emailErr) {
      console.error('Email sending failed:', emailErr.message);
      // Don't fail the request if email fails
    }

    res.status(201).json({ message: 'Message sent successfully!', contact });
  } catch (err) {
    console.error('Contact error:', err.message);
    res.status(500).json({ message: 'Failed to send message', error: err.message });
  }
};

module.exports = { submitContact };

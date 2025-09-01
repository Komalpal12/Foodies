const Contact = require("../AllModels/contactModal");
const nodemailer = require("nodemailer");

const createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // 1. Save in MongoDBnpm i 
    const contact = new Contact({ name, email, message });
    await contact.save();

    // 2. Send Email with Nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // your Gmail
        pass: process.env.EMAIL_PASS, // App Password
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "receiverEmail@gmail.com", // fixed receiver
      subject: `New Contact from ${name}`,
      text: `You received a new message:\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
    };

    await transporter.sendMail(mailOptions);

    res.status(201).json({ success: true, message: "Message sent & saved", contact });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = { createContact };

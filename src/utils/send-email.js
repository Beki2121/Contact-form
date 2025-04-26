require("dotenv").config(); // Load environment variables
const nodemailer = require("nodemailer");

const sendEmail = async ({ from, to, subject, text }) => {
  // Configure the transporter
  const transporter = nodemailer.createTransport({
    service: "gmail", // Use your email service
    auth: {
      user: process.env.EMAIL_USER, // Use environment variable
      pass: process.env.EMAIL_PASS, // Use environment variable
    },
  });

  // Email options
  const mailOptions = {
    from,
    to,
    subject,
    text,
  };

  // Send the email
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent: " + info.response);
    return info;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
};

module.exports = sendEmail;

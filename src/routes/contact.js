const express = require("express");
const sendEmail = require("../utils/send-email");

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    await sendEmail({
      from: email,
      to: "berekethabtamu2121@gmail.com", // Replace with the recipient's email
      subject: subject,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });

    // Respond with the sent information and success message
    res.status(200).json({
      success: true,
      message: "Message sent successfully!",
      data: {
        name: name,
        email: email,
        subject: subject,
        message: message,
      },
    });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({
      success: false,
      message: "Error sending message. Please try again later.",
    });
  }
});

module.exports = router;

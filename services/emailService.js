const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT, 10),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmailNotification = async (to, subject, message) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      text: message,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

const sendTicketCreatedEmail = async (userEmail, ticket) => {
  const subject = `Ticket Created: ${ticket.subject}`;
  const message = `
    Hello,
    
    A new ticket has been created with the following details:
    
    Subject: ${ticket.subject}
    Description: ${ticket.description}
    Category: ${ticket.category}
    Priority: ${ticket.priority}
    
    You can view and manage this ticket in the QuickDesk system.
    
    Thank you,
    QuickDesk Team
  `;

  return await sendEmailNotification(userEmail, subject, message);
};

const sendTicketStatusUpdateEmail = async (userEmail, ticket) => {
  const subject = `Ticket Status Updated: ${ticket.subject}`;
  const message = `
    Hello,
    
    The status of your ticket "${ticket.subject}" has been updated to: ${ticket.status}
    
    You can view the ticket details and any comments in the QuickDesk system.
    
    Thank you,
    QuickDesk Team
  `;

  return await sendEmailNotification(userEmail, subject, message);
};

module.exports = {
  sendEmailNotification,
  sendTicketCreatedEmail,
  sendTicketStatusUpdateEmail,
};

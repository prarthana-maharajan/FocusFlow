const nodemailer = require('nodemailer');

// Create nodemailer transporter
const createTransporter = () => {
  const transporter = nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  return transporter;
};

// Send verification email
const sendVerificationEmail = async (email, token, name) => {
  try {
    const transporter = createTransporter();

    // Verification URL
    const verificationUrl = `http://localhost:${process.env.PORT || 5000}/api/auth/verify/${token}`;

    // Email options
    const mailOptions = {
      from: `"FocusFlow Todo App" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Verify Your Email - FocusFlow Todo Application',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .container {
              background-color: #f9f9f9;
              border-radius: 10px;
              padding: 30px;
              border: 1px solid #e0e0e0;
            }
            .header {
              text-align: center;
              color: #4CAF50;
              margin-bottom: 30px;
            }
            .content {
              background-color: white;
              padding: 20px;
              border-radius: 5px;
              margin-bottom: 20px;
            }
            .button {
              display: inline-block;
              padding: 12px 30px;
              background-color: #4CAF50;
              color: white;
              text-decoration: none;
              border-radius: 5px;
              margin: 20px 0;
              font-weight: bold;
            }
            .button:hover {
              background-color: #45a049;
            }
            .footer {
              text-align: center;
              font-size: 12px;
              color: #666;
              margin-top: 20px;
            }
            .link {
              word-break: break-all;
              color: #4CAF50;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎯 Welcome to FocusFlow!</h1>
            </div>
            <div class="content">
              <h2>Hello ${name}!</h2>
              <p>Thank you for registering with FocusFlow Todo Application.</p>
              <p>To complete your registration and start managing your tasks, please verify your email address by clicking the button below:</p>
              
              <div style="text-align: center;">
                <a href="${verificationUrl}" class="button">Verify Email Address</a>
              </div>
              
              <p>Or copy and paste this link in your browser:</p>
              <p class="link">${verificationUrl}</p>
              
              <p><strong>Note:</strong> This verification link is unique to your account and should not be shared with anyone.</p>
            </div>
            <div class="footer">
              <p>If you didn't create an account with FocusFlow, please ignore this email.</p>
              <p>&copy; 2025 FocusFlow Todo Application. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
        Hello ${name}!
        
        Thank you for registering with FocusFlow Todo Application.
        
        To complete your registration, please verify your email address by clicking the link below:
        
        ${verificationUrl}
        
        If you didn't create an account with FocusFlow, please ignore this email.
        
        © 2025 FocusFlow Todo Application. All rights reserved.
      `,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Verification email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Error sending verification email:', error);
    throw error;
  }
};

module.exports = {
  createTransporter,
  sendVerificationEmail,
};

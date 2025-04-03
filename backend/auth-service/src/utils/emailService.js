// src/utils/emailService.js
const nodemailer = require('nodemailer');
const config = require('../config');

/**
 * Email Service for sending transactional emails
 */
class EmailService {
  constructor() {
    // Create transport based on configuration
    this.transporter = nodemailer.createTransport({
      host: config.EMAIL_HOST,
      port: config.EMAIL_PORT,
      secure: config.EMAIL_PORT === 465, // true for 465, false for other ports
      auth: {
        user: config.EMAIL_USER,
        pass: config.EMAIL_PASSWORD
      }
    });
    
    // Default from address
    this.defaultFrom = config.EMAIL_FROM;
  }
  
  /**
   * Send an email
   * @param {Object} options - Email options
   * @param {string} options.to - Recipient email
   * @param {string} options.subject - Email subject
   * @param {string} options.text - Plain text content
   * @param {string} [options.html] - HTML content
   * @param {string} [options.from] - Sender email (defaults to config)
   * @returns {Promise<Object>} Nodemailer send result
   */
  async sendEmail(options) {
    try {
      const mailOptions = {
        from: options.from || this.defaultFrom,
        to: options.to,
        subject: options.subject,
        text: options.text,
        html: options.html
      };
      
      return await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  }
  
  /**
   * Send verification email
   * @param {string} to - Recipient email
   * @param {string} verificationUrl - URL for email verification
   * @returns {Promise<Object>} Send result
   */
  async sendVerificationEmail(to, verificationUrl) {
    const subject = 'Verify Your Email Address';
    
    const text = `
      Please verify your email address by clicking on the link below:
      
      ${verificationUrl}
      
      This link will expire in 24 hours.
      
      If you did not create an account, please ignore this email.
    `;
    
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Verify Your Email Address</h2>
        <p>Please verify your email address by clicking on the link below:</p>
        <p>
          <a href="${verificationUrl}" style="display: inline-block; padding: 10px 20px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 4px;">
            Verify Email
          </a>
        </p>
        <p>This link will expire in 24 hours.</p>
        <p>If you did not create an account, please ignore this email.</p>
      </div>
    `;
    
    return this.sendEmail({ to, subject, text, html });
  }
  
  /**
   * Send password reset email
   * @param {string} to - Recipient email
   * @param {string} resetUrl - URL for password reset
   * @returns {Promise<Object>} Send result
   */
  async sendPasswordResetEmail(to, resetUrl) {
    const subject = 'Reset Your Password';
    
    const text = `
      You requested a password reset. Please click on the link below to reset your password:
      
      ${resetUrl}
      
      This link will expire in 1 hour.
      
      If you did not request a password reset, please ignore this email.
    `;
    
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Reset Your Password</h2>
        <p>You requested a password reset. Please click on the button below to reset your password:</p>
        <p>
          <a href="${resetUrl}" style="display: inline-block; padding: 10px 20px; background-color: #2196F3; color: white; text-decoration: none; border-radius: 4px;">
            Reset Password
          </a>
        </p>
        <p>This link will expire in 1 hour.</p>
        <p>If you did not request a password reset, please ignore this email.</p>
      </div>
    `;
    
    return this.sendEmail({ to, subject, text, html });
  }
  
  /**
   * Send welcome email
   * @param {string} to - Recipient email
   * @param {string} name - Recipient name
   * @returns {Promise<Object>} Send result
   */
  async sendWelcomeEmail(to, name) {
    const subject = 'Welcome to Our Platform';
    
    const text = `
      Hi ${name},
      
      Welcome to our platform! We're excited to have you on board.
      
      If you have any questions or need assistance, please don't hesitate to reach out.
      
      Best regards,
      The Team
    `;
    
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>Welcome to Our Platform!</h2>
        <p>Hi ${name},</p>
        <p>We're excited to have you on board. Your account is now active.</p>
        <p>If you have any questions or need assistance, please don't hesitate to reach out.</p>
        <p>Best regards,<br>The Team</p>
      </div>
    `;
    
    return this.sendEmail({ to, subject, text, html });
  }
  
  /**
   * Send security alert email
   * @param {string} to - Recipient email
   * @param {Object} alertInfo - Alert information
   * @returns {Promise<Object>} Send result
   */
  async sendSecurityAlertEmail(to, alertInfo) {
    const subject = 'Security Alert: ' + alertInfo.title;
    
    const text = `
      Security Alert: ${alertInfo.title}
      
      We detected the following activity on your account:
      
      ${alertInfo.description}
      
      Time: ${alertInfo.time}
      Location: ${alertInfo.location || 'Unknown'}
      Device: ${alertInfo.device || 'Unknown'}
      IP Address: ${alertInfo.ipAddress || 'Unknown'}
      
      If this was you, you can ignore this email.
      
      If you didn't perform this action, please secure your account by changing your password immediately.
    `;
    
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #f44336;">Security Alert: ${alertInfo.title}</h2>
        <p>We detected the following activity on your account:</p>
        <p><strong>${alertInfo.description}</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Time</strong></td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${alertInfo.time}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Location</strong></td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${alertInfo.location || 'Unknown'}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Device</strong></td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${alertInfo.device || 'Unknown'}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>IP Address</strong></td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${alertInfo.ipAddress || 'Unknown'}</td>
          </tr>
        </table>
        <p>If this was you, you can ignore this email.</p>
        <p>If you didn't perform this action, please secure your account by changing your password immediately.</p>
        <p>
          <a href="${alertInfo.securityUrl}" style="display: inline-block; padding: 10px 20px; background-color: #f44336; color: white; text-decoration: none; border-radius: 4px;">
            Secure Your Account
          </a>
        </p>
      </div>
    `;
    
    return this.sendEmail({ to, subject, text, html });
  }
}

// Create a singleton instance
const emailService = new EmailService();

// Export functions for direct use
module.exports = {
  sendVerificationEmail: (to, verificationUrl) => 
    emailService.sendVerificationEmail(to, verificationUrl),
  
  sendPasswordResetEmail: (to, resetUrl) => 
    emailService.sendPasswordResetEmail(to, resetUrl),
  
  sendWelcomeEmail: (to, name) => 
    emailService.sendWelcomeEmail(to, name),
  
  sendSecurityAlertEmail: (to, alertInfo) => 
    emailService.sendSecurityAlertEmail(to, alertInfo),
  
  // Export the service instance for advanced usage
  emailService
};
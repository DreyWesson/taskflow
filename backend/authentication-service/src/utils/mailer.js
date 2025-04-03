/**
 * Email service utilities
 * Handles email sending with template support and retry logic
 */

const nodemailer = require('nodemailer');
const fs = require('fs').promises;
const path = require('path');
const handlebars = require('handlebars');
const config = require('../config');

// Logger (replace with actual logger when implemented)
const logger = console;

// In-memory template cache
const templateCache = new Map();

// Create nodemailer transport based on configuration
let transport = null;

/**
 * Initialize the email transport
 * @returns {Object} Configured nodemailer transport
 */
const initializeTransport = () => {
  if (transport) return transport;

  if (!config.email.enabled) {
    logger.warn('Email service is disabled in configuration');
    return null;
  }

  try {
    // Select transport based on provider configuration
    switch (config.email.provider.toLowerCase()) {
      case 'smtp':
        transport = nodemailer.createTransport({
          host: config.email.smtp.host,
          port: config.email.smtp.port,
          secure: config.email.smtp.secure,
          auth: {
            user: config.email.smtp.auth.user,
            pass: config.email.smtp.auth.pass
          },
          // Add TLS options for security if using secure connection
          ...(config.email.smtp.secure && {
            tls: {
              minVersion: 'TLSv1.2'
            }
          })
        });
        break;
      
      case 'sendgrid':
        // Assuming SendGrid API key is in smtp.auth.pass
        transport = nodemailer.createTransport({
          service: 'SendGrid',
          auth: {
            user: 'apikey', // SendGrid requires this to be 'apikey'
            pass: config.email.smtp.auth.pass
          }
        });
        break;
      
      case 'ses':
        // To use AWS SES, you need to install the aws-sdk package
        // This is a simplified example, might need additional configuration
        try {
          const aws = require('aws-sdk');
          const ses = new aws.SES({
            apiVersion: '2010-12-01',
            region: config.email.ses?.region || 'us-east-1',
            accessKeyId: config.email.ses?.accessKeyId,
            secretAccessKey: config.email.ses?.secretAccessKey
          });
          
          transport = nodemailer.createTransport({
            SES: { ses, aws }
          });
        } catch (error) {
          logger.error('Failed to initialize AWS SES. Make sure aws-sdk is installed:', error);
          return null;
        }
        break;
      
      case 'test':
        // Test/development transport which doesn't actually send emails
        transport = nodemailer.createTransport({
          jsonTransport: true // Will generate JSON instead of sending
        });
        break;
      
      default:
        logger.error(`Unsupported email provider: ${config.email.provider}`);
        return null;
    }

    // Verify transport configuration
    if (config.server.isProduction) {
      transport.verify((error) => {
        if (error) {
          logger.error('Email transport verification failed:', error);
        } else {
          logger.info('Email transport ready to send messages');
        }
      });
    }

    return transport;
  } catch (error) {
    logger.error('Failed to initialize email transport:', error);
    return null;
  }
};

/**
 * Load and compile email template
 * @param {string} templateName - Template name (without extension)
 * @returns {Promise<Function>} Compiled template function
 */
const loadTemplate = async (templateName) => {
  // Check cache first
  if (templateCache.has(templateName)) {
    return templateCache.get(templateName);
  }

  try {
    const templatePath = path.join(
      config.email.templatesDir,
      `${templateName}.html`
    );

    // Read template file
    const templateSource = await fs.readFile(templatePath, 'utf8');
    
    // Compile the template using Handlebars
    const compiledTemplate = handlebars.compile(templateSource);
    
    // Store in cache
    templateCache.set(templateName, compiledTemplate);
    
    return compiledTemplate;
  } catch (error) {
    logger.error(`Failed to load email template '${templateName}':`, error);
    throw error;
  }
};

/**
 * Send an email with template support and retry logic
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email address
 * @param {string} options.subject - Email subject
 * @param {string} [options.text] - Plain text email body
 * @param {string} [options.html] - HTML email body
 * @param {string} [options.template] - Template name to use
 * @param {Object} [options.templateData] - Data to pass to template
 * @param {string} [options.from] - Sender address (defaults to config)
 * @param {number} [options.maxRetries=2] - Maximum retry attempts
 * @returns {Promise<Object>} Email send result
 */
const sendEmail = async (options) => {
  if (!config.email.enabled) {
    logger.warn('Attempted to send email while email service is disabled');
    return { sent: false, error: 'Email service disabled' };
  }

  // Initialize transport if not already done
  if (!transport) {
    transport = initializeTransport();
    if (!transport) {
      throw new Error('Email transport not available');
    }
  }

  const { to, subject, text, html, template, templateData, from, maxRetries = 2 } = options;

  let emailHtml = html;
  let emailText = text;

  // Compile template if specified
  if (template) {
    try {
      const compiledTemplate = await loadTemplate(template);
      emailHtml = compiledTemplate(templateData || {});
      
      // Generate plain text version if no text provided
      if (!emailText) {
        // Very basic HTML to text conversion
        // In a production app, you might want to use a library like html-to-text
        emailText = emailHtml
          .replace(/<[^>]*>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
      }
    } catch (error) {
      logger.error(`Failed to process email template '${template}':`, error);
      throw error;
    }
  }

  // Configure email message
  const message = {
    from: from || config.email.from,
    to,
    subject,
    text: emailText,
    html: emailHtml
  };

  // Send email with retry logic
  return sendWithRetry(message, maxRetries);
};

/**
 * Send email with retry logic
 * @param {Object} message - Nodemailer message object
 * @param {number} maxRetries - Maximum retry attempts
 * @param {number} [attempt=0] - Current attempt number
 * @returns {Promise<Object>} Email send result
 */
const sendWithRetry = async (message, maxRetries, attempt = 0) => {
  try {
    // Log attempt (only if retrying)
    if (attempt > 0) {
      logger.info(`Retry attempt ${attempt}/${maxRetries} for email to ${message.to}`);
    }

    // Send the email
    const result = await transport.sendMail(message);
    
    logger.info(`Email sent successfully to ${message.to}`, {
      messageId: result.messageId,
      subject: message.subject
    });
    
    return { 
      sent: true, 
      messageId: result.messageId,
      response: result.response,
      // Include raw preview URL for test transport
      preview: result.message ? nodemailer.getTestMessageUrl(result) : undefined
    };
  } catch (error) {
    logger.error(`Error sending email to ${message.to}:`, error);

    // Retry if we haven't reached max retries
    if (attempt < maxRetries) {
      // Exponential backoff delay
      const delay = Math.pow(2, attempt) * 1000;
      logger.info(`Retrying in ${delay}ms...`);
      
      await new Promise((resolve) => setTimeout(resolve, delay));
      return sendWithRetry(message, maxRetries, attempt + 1);
    }

    // Max retries reached, throw error
    throw error;
  }
};

/**
 * Send a verification email
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.name - Recipient name
 * @param {string} options.token - Verification token
 * @param {string} options.verificationUrl - Base URL for verification
 * @returns {Promise<Object>} Email send result
 */
const sendVerificationEmail = async (options) => {
  const { to, name, token, verificationUrl } = options;
  
  // Build full verification URL
  const verifyUrl = `${verificationUrl}?token=${token}`;
  
  return sendEmail({
    to,
    subject: 'Verify Your Email Address',
    template: 'verification-email',
    templateData: {
      name,
      verifyUrl,
      expiryHours: config.email.verificationTokenExpiry / 3600
    }
  });
};

/**
 * Send a password reset email
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.name - Recipient name
 * @param {string} options.token - Reset token
 * @param {string} options.resetUrl - Base URL for password reset
 * @returns {Promise<Object>} Email send result
 */
const sendPasswordResetEmail = async (options) => {
  const { to, name, token, resetUrl } = options;
  
  // Build full reset URL
  const fullResetUrl = `${resetUrl}?token=${token}`;
  
  return sendEmail({
    to,
    subject: 'Reset Your Password',
    template: 'password-reset',
    templateData: {
      name,
      resetUrl: fullResetUrl,
      expiryHours: config.email.resetPasswordTokenExpiry / 3600
    }
  });
};

/**
 * Send an email change notification
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email (new email)
 * @param {string} options.oldEmail - Old email address
 * @param {string} options.name - Recipient name
 * @param {string} options.token - Verification token for new email
 * @param {string} options.verificationUrl - Base URL for verification
 * @returns {Promise<Object>} Email send result
 */
const sendEmailChangeEmail = async (options) => {
  const { to, oldEmail, name, token, verificationUrl } = options;
  
  // Build full verification URL
  const verifyUrl = `${verificationUrl}?token=${token}`;
  
  return sendEmail({
    to,
    subject: 'Verify Your New Email Address',
    template: 'email-change',
    templateData: {
      name,
      oldEmail,
      newEmail: to,
      verifyUrl,
      expiryHours: config.email.verificationTokenExpiry / 3600
    }
  });
};

module.exports = {
  initializeTransport,
  sendEmail,
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendEmailChangeEmail
};
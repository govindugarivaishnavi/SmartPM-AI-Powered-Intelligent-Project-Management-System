const nodemailer = require('nodemailer');

// Warn at startup if email credentials are not configured
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'your_16_char_app_password_here') {
    console.warn('\n⚠️  WARNING: Gmail SMTP credentials not configured!');
    console.warn('   Set EMAIL_USER and EMAIL_PASS in server/.env');
    console.warn('   Emails will FAIL until this is configured.\n');
}

const emailService = {
    /**
     * Send an email using Gmail SMTP
     * @param {string} to       - Recipient email address
     * @param {string} subject  - Email subject
     * @param {string} text     - Plain text fallback body
     * @param {string} html     - HTML body (rendered in email clients)
     */
    sendEmail: async (to, subject, text, html) => {
        // Validate credentials before attempting to send
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'your_16_char_app_password_here') {
            console.error(`❌ Cannot send email to ${to}: Gmail credentials not set in .env`);
            return { success: false, error: 'Email credentials not configured' };
        }

        try {
            // Gmail SMTP transporter
            const transporter = nodemailer.createTransport({
                host: 'smtp.gmail.com',
                port: 587,
                secure: false,          // STARTTLS on port 587
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS  // Must be a Gmail App Password
                },
                tls: {
                    rejectUnauthorized: false      // Allow self-signed certs in dev
                }
            });

            const info = await transporter.sendMail({
                from: `"AI Project Manager" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
                to,
                subject,
                text,
                html
            });

            console.log(`✅ Email delivered to ${to} — ID: ${info.messageId}`);
            return { success: true, messageId: info.messageId };

        } catch (error) {
            console.error(`❌ Email delivery failed for ${to}:`, error.message);

            // Helpful diagnosis for the most common error
            if (error.code === 'EAUTH') {
                console.error('   → AUTH error: Make sure EMAIL_PASS is a Gmail App Password, NOT your account password.');
                console.error('   → Visit: https://myaccount.google.com/apppasswords');
            }
            if (error.code === 'ECONNREFUSED') {
                console.error('   → Connection refused: Check your network or firewall settings.');
            }

            return { success: false, error: error.message };
        }
    }
};

module.exports = emailService;

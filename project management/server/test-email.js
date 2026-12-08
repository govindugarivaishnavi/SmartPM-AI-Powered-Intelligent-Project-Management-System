require('dotenv').config();
const nodemailer = require('nodemailer');

async function testEmail() {
    console.log('Testing Gmail SMTP...');
    console.log('EMAIL_USER:', process.env.EMAIL_USER);
    console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '✓ Set' : '✗ Missing');

    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        },
        tls: { rejectUnauthorized: false }
    });

    try {
        const info = await transporter.sendMail({
            from: `"AI Project Manager" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,  // Send test to yourself
            subject: '✅ Test — AI Project Manager Email Working!',
            text: `Hello!\n\nYour email setup is working correctly.\n\nProject invitations will now be sent automatically to all team members when a new project is created.\n\nThank you,\nAI Project Management Team`,
            html: `
                <div style="font-family: 'Segoe UI', sans-serif; max-width:500px; margin:auto; border:1px solid #e2e8f0; border-radius:12px; overflow:hidden;">
                    <div style="background: linear-gradient(135deg, #4f46e5, #7c3aed); padding:28px; text-align:center;">
                        <h2 style="color:white; margin:0;">✅ Email Setup Working!</h2>
                        <p style="color:rgba(255,255,255,0.8); margin:8px 0 0; font-size:14px;">AI Project Manager</p>
                    </div>
                    <div style="padding:28px;">
                        <p style="color:#334155; font-size:15px;">Hello,</p>
                        <p style="color:#64748b;">Your Gmail SMTP is configured correctly. Project invitation emails will now be sent <strong>automatically</strong> to all team members whenever a new project is created.</p>
                        <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:16px; margin:20px 0;">
                            <p style="color:#166534; font-weight:700; margin:0;">✅ Gmail credentials verified and active</p>
                        </div>
                    </div>
                    <div style="background:#f8fafc; border-top:1px solid #e2e8f0; padding:16px; text-align:center;">
                        <p style="font-size:11px; color:#94a3b8; margin:0;">AI Project Manager — Automated Email System</p>
                    </div>
                </div>
            `
        });

        console.log('\n🎉 SUCCESS! Test email sent!');
        console.log('Message ID:', info.messageId);
        console.log(`Check inbox: ${process.env.EMAIL_USER}`);
    } catch (err) {
        console.error('\n❌ FAILED:', err.message);
        if (err.code === 'EAUTH') {
            console.error('→ App Password is incorrect. Re-generate at https://myaccount.google.com/apppasswords');
        }
    }
}

testEmail();

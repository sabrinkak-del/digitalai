const express = require('express');
const cors = require('cors');
const { Resend } = require('resend');

const app = express();
const port = 3000;

// Initialize Resend with your API Key
const resend = new Resend('re_bpvu3Pvw_C9rjapoviDmaM4HV41snFQJk');

app.use(cors());
app.use(express.json());

app.post('/send-email', async (req, res) => {
    const { name, email, message } = req.body;
    console.log('Received email request:', { name, email });

    if (!name || !email || !message) {
        return res.status(400).json({ success: false, error: 'כל השדות (שם, אימייל והודעה) הם חובה' });
    }

    try {
        const data = await resend.emails.send({
            from: 'AI Master <onboarding@resend.dev>',
            to: ['sabrinka.k@gmail.com'],
            reply_to: email,
            subject: `פנייה חדשה מהאתר - ${name}`,
            html: `
                <div style="direction: rtl; font-family: sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
                    <h2 style="color: #00d2ff;">קיבלת פנייה חדשה מאתר AI Master</h2>
                    <p><strong>שם השולח:</strong> ${name}</p>
                    <p><strong>אימייל לחזרה:</strong> ${email}</p>
                    <hr>
                    <p><strong>הודעה:</strong></p>
                    <p style="white-space: pre-wrap;">${message}</p>
                </div>
            `,
        });

        if (data.error) {
            console.error('Resend API Error:', data.error);
            return res.status(500).json({ success: false, error: data.error.message });
        }

        console.log('Email sent successfully:', data);
        res.status(200).json({ success: true, data });
    } catch (error) {
        console.error('Unexpected server error:', error);
        res.status(500).json({ success: false, error: error.message || 'שגיאה פנימית בשרת' });
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

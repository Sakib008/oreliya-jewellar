import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY;

if (!resendApiKey) {
    console.warn('RESEND_API_KEY is missing. Emails will not send.');
}

const resend = new Resend(resendApiKey);

// Replace with your verified domain or onboarding@resend.dev for testing
const FROM_EMAIL = 'onboarding@resend.dev';

export async function sendEmail({
    to,
    subject,
    html,
}: {
    to: string;
    subject: string;
    html: string;
}) {
    if (!resendApiKey) return;

    try {
        const { data, error } = await resend.emails.send({
            from: `Oreliya Jewelry <${FROM_EMAIL}>`,
            to,
            subject,
            html,
        });

        if (error) {
            console.error('Resend Error:', error);
            return null;
        }

        return data;
    } catch (error) {
        console.error('Failed to send email:', error);
        return null;
    }
}

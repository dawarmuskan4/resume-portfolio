// app/lib/send.ts
'use server';

import { Resend } from 'resend';

const ENVIRONMENT = process.env.NEXT_PUBLIC_ENVIRONMENT!;

const RESEND_API_KEY = ENVIRONMENT === "local" ? process.env.NEXT_PUBLIC_RESEND_API_KEY : process.env.RESEND_API_KEY;

const EMAIL_FROM = ENVIRONMENT === "local" ? process.env.NEXT_PUBLIC_EMAIL_FROM : process.env.EMAIL_FROM;
const EMAIL_TO = ENVIRONMENT === "local" ? process.env.NEXT_PUBLIC_EMAIL_TO : process.env.EMAIL_TO;



export async function sendEmail(formData: FormData, user: any) {

  const resend = new Resend(user.resendApiKey! || RESEND_API_KEY);
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  //console.log(name, email, message);  

  try {
    await resend.emails.send({
      from: user.resendFromEmail! || EMAIL_FROM!,
      to: user.email! || EMAIL_TO!,
      subject: `Portfolio Contact from ${name}`,
      html: `<p><strong>${name}</strong> (${email}) says:</p><p>${message}</p>`,
    });

    return { success: true };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: 'Email failed to send' };
  }
}

// app/api/send-email/route.ts
import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    const data = await resend.emails.send({
      // IMPORTANT: Use YOUR verified email, not the user's
      from: 'Portfolio <onboarding@resend.dev>', // Or use onboarding@resend.dev for testing
      
      // Put the user's email in reply-to so you can reply directly
      replyTo: email,
      
      // Send to yourself
      to: ['ammarmazher10@gmail.com'],
      
      subject: `Portfolio Contact: ${subject}`,
      
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr />
        <p>You can reply directly to this email to respond to ${name}.</p>
      `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error:any) {
    console.error('Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
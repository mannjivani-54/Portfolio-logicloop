import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (!transporter) {
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    if (!user || !pass) {
      console.warn("Email credentials missing. Email sending will be skipped.");
      return null;
    }

    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: user,
        pass: pass,
      },
    });
  }
  return transporter;
}

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();
    
    console.log("Contact form submission received:", { name, email, subject, message });

    const mailTransporter = getTransporter();

    if (mailTransporter) {
      try {
        await mailTransporter.sendMail({
          from: `"${name}" <${process.env.EMAIL_USER}>`,
          to: "help.logicloop@gmail.com",
          replyTo: email,
          subject: `Logic Loop Contact: ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #333;">
              <h2 style="color: #6366f1;">New Message from Logic Loop</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Subject:</strong> ${subject}</p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
              <p><strong>Message:</strong></p>
              <p style="white-space: pre-wrap;">${message}</p>
            </div>
          `
        });
        console.log("Email sent successfully to help.logicloop@gmail.com");
      } catch (error) {
        console.error("Error sending email:", error);
      }
    } else {
      console.log("Skipping email send due to missing credentials.");
    }

    return NextResponse.json({ 
      success: true, 
      message: "Message received successfully! We'll get back to you soon." 
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json({ success: false, error: "Failed to process request" }, { status: 500 });
  }
}

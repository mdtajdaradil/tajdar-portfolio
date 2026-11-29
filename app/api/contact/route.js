import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const line = s => String(s || '').replace(/[\r\n]+/g, ' ').trim(); // no header injection
const cap = (s, n) => String(s || '').slice(0, n);

export async function POST(req) {
  try {
    const d = await req.json();
    if (d.web) return NextResponse.json({ ok: true }); // honeypot: bots fill this

    const name = line(cap(d.n, 100)), email = line(cap(d.e, 150)), company = line(cap(d.c, 150));
    const role = line(cap(d.r, 150)), type = line(cap(d.s, 50)), message = cap(d.d, 5000).trim();

    if (!name || !message) return NextResponse.json({ error: 'Name and message are required.' }, { status: 400 });
    if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });

    // reCAPTCHA check (server side, the secret key never reaches the browser)
    const secret = process.env.RECAPTCHA_SECRET_KEY;
    if (!secret) {
      console.error('Contact form: RECAPTCHA_SECRET_KEY is not set.');
      return NextResponse.json({ error: 'Captcha is not configured on the server.' }, { status: 500 });
    }
    if (!d.captcha) return NextResponse.json({ error: 'Please complete the captcha.' }, { status: 400 });
    const rc = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: String(d.captcha) }),
    }).then(r => r.json()).catch(() => ({ success: false }));
    if (!rc.success) return NextResponse.json({ error: 'Captcha check failed. Please try again.' }, { status: 400 });

    const user = process.env.GMAIL_USER, pass = process.env.GMAIL_APP_PASSWORD;
    if (!user || !pass) {
      console.error('Contact form: GMAIL_USER or GMAIL_APP_PASSWORD is not set.');
      return NextResponse.json({ error: 'Mail is not configured on the server.' }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } });
    await transporter.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      to: process.env.CONTACT_TO || user,
      replyTo: email,
      subject: `[Portfolio] ${type || 'Enquiry'}${role ? ': ' + role : ''} from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || '-'}\nRole: ${role || '-'}\nType: ${type || '-'}\n\n${message}`,
      html: `<h3>New portfolio enquiry</h3>
<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Company:</b> ${esc(company || '-')}<br><b>Role:</b> ${esc(role || '-')}<br><b>Type:</b> ${esc(type || '-')}</p>
<p><b>Message:</b><br>${esc(message).replace(/\n/g, '<br>')}</p>`,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Contact form error:', err);
    return NextResponse.json({ error: 'Could not send the message. Please try WhatsApp.' }, { status: 500 });
  }
}
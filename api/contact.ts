interface ContactPayload {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

declare const process: {
  env: Record<string, string | undefined>;
};

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const service = (body.service ?? 'General Inquiry').trim();
    const message = (body.message ?? '').trim();

    if (!name || !email || !message) {
      return Response.json(
        { ok: false, error: 'Please provide your name, email, and project details.' },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return Response.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'himanshu.design@gmail.com';
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (resendKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio Contact <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${service} inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return Response.json(
          { ok: false, error: 'Unable to send email via mail provider right now.' },
          { status: 502 }
        );
      }

      return Response.json({
        ok: true,
        mode: 'email',
        message: 'Thanks! Your message has been emailed directly to Himanshu.',
      });
    }

    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `New Portfolio Inquiry from *${name}* (${email})\n*Service:* ${service}\n*Message:* ${message}`,
        }),
      });

      return Response.json({
        ok: true,
        mode: 'webhook',
        message: 'Thanks! Your message was delivered to Himanshu.',
      });
    }

    // Default Vercel serverless response when optional mail/webhook secrets are not configured yet.
    console.info('[Portfolio Contact]', { name, email, service, messageLength: message.length });

    return Response.json({
      ok: true,
      mode: 'serverless',
      message: 'Message received! Himanshu will get back to you within 24 hours.',
    });
  } catch {
    return Response.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}

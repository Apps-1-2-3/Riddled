import { NextResponse } from 'next/server';

const recipient = 'apurvasankol@gmail.com';

function wordCount(value: string) {
  return value.trim() ? value.trim().split(/\s+/).length : 0;
}

export async function POST(request: Request) {
  let body: { message?: unknown };
  try {
    body = await request.json() as { message?: unknown };
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message) return NextResponse.json({ error: 'Feedback is required.' }, { status: 400 });
  if (wordCount(message) > 250) return NextResponse.json({ error: 'Feedback must be 250 words or fewer.' }, { status: 400 });
  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not configured.');
    return NextResponse.json({ error: 'Feedback is temporarily unavailable.' }, { status: 503 });
  }
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'Riddled <onboarding@resend.dev>', to: recipient, subject: 'Riddled Feedback', text: message }),
    });
    if (!response.ok) {
      console.error('Resend rejected feedback:', await response.text());
      return NextResponse.json({ error: 'Could not send feedback.' }, { status: 502 });
    }
  } catch (error) {
    console.error('Resend feedback request failed:', error);
    return NextResponse.json({ error: 'Could not send feedback.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

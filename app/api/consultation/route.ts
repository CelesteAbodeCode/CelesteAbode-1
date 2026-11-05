import { NextRequest, NextResponse } from 'next/server';
import { sendFormSubmissionEmail } from '@/lib/email-service';
import { getClientIP } from '@/lib/security';
import { checkDistributedRateLimit } from '@/lib/redis-rate-limit';
import { consultationSchema, firstFormError, splitPersonName } from '@/lib/public-form-schemas';

export async function POST(request: NextRequest) {
  try {
    const clientIP = getClientIP(request);
    const rateLimit = await checkDistributedRateLimit(`consultation:${clientIP}`, {
      maxRequests: 10,
      windowMs: 60_000,
    });
    if (!rateLimit.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a moment before trying again.' },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON in request body' }, { status: 400 });
    }

    const parsed = consultationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: firstFormError(parsed.error) }, { status: 400 });
    }

    const data = parsed.data;
    const { firstName, lastName } = splitPersonName(data.name);

    const emailResult = await sendFormSubmissionEmail({
      formType: 'consultation',
      firstName,
      lastName,
      email: data.email.toLowerCase(),
      phone: data.phone,
      budget: data.budget,
      propertyType: data.propertyType,
      timeline: data.timeline,
      message: data.message || '',
    });

    if (!emailResult.success) {
      console.error('Failed to send consultation email:', emailResult.error);
      return NextResponse.json({ error: 'Failed to send email. Please try again.' }, { status: 500 });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Consultation request submitted successfully',
        messageId: emailResult.messageId,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Consultation form submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

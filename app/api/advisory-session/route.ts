import { NextRequest, NextResponse } from 'next/server';
import { sendFormSubmissionEmail } from '@/lib/email-service';
import { storeLead, updateLeadEmailStatus } from '@/lib/lead-service';
import { getClientIP } from '@/lib/security';
import { checkDistributedRateLimit } from '@/lib/redis-rate-limit';
import { advisorySessionSchema, firstFormError, splitPersonName } from '@/lib/public-form-schemas';

export async function POST(request: NextRequest) {
  const clientIP = getClientIP(request);
  try {
    const rateLimit = await checkDistributedRateLimit(`advisory-session:${clientIP}`, {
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

    const parsed = advisorySessionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: firstFormError(parsed.error) }, { status: 400 });
    }

    const data = parsed.data;
    const { firstName, lastName } = splitPersonName(data.name);

    const leadResult = await storeLead({
      firstName,
      lastName,
      email: data.email.toLowerCase(),
      phone: data.phone,
      formType: 'advisory-session',
      formSource: 'advisory-session-page',
      formData: {
        budget: data.budget,
        propertyType: data.propertyType,
        timeline: data.timeline,
        location: data.location || '',
        message: data.message || '',
      },
      clientIP,
    });

    if (!leadResult.success) {
      console.error('Failed to store lead in database:', leadResult.error);
    }

    const emailResult = await sendFormSubmissionEmail({
      formType: 'advisory-session',
      firstName,
      lastName,
      email: data.email.toLowerCase(),
      phone: data.phone,
      budget: data.budget,
      propertyType: data.propertyType,
      timeline: data.timeline,
      location: data.location || '',
      message: data.message || '',
    });

    if (leadResult.success && leadResult.leadId) {
      await updateLeadEmailStatus(leadResult.leadId, emailResult.success, emailResult.error);
    }

    if (!emailResult.success) {
      console.error('Failed to send advisory session email:', emailResult.error);
      return NextResponse.json({ error: 'Failed to send email. Please try again.' }, { status: 500 });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Advisory session request submitted successfully',
        messageId: emailResult.messageId,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Advisory session form submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

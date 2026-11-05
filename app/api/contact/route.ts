import { NextRequest, NextResponse } from 'next/server';
import { sendFormSubmissionEmail, type EmailResult } from '@/lib/email-service';
import type { FormSubmissionData } from '@/lib/email-client';
import { getClientIP, sanitizeHTML } from '@/lib/security';
import { storeLead, updateLeadEmailStatus } from '@/lib/lead-service';
import { checkDistributedRateLimit } from '@/lib/redis-rate-limit';
import {
  contactFormSchema,
  firstFormError,
  isAllowedContactFormSource,
  segmentedEntrySchema,
} from '@/lib/public-form-schemas';

async function limitContact(clientIP: string) {
  return checkDistributedRateLimit(`contact:${clientIP}`, { maxRequests: 10, windowMs: 60_000 });
}

function rateLimitResponse(resetTime: number) {
  return NextResponse.json(
    { error: 'Too many requests. Please wait a moment before trying again.' },
    {
      status: 429,
      headers: {
        'X-RateLimit-Limit': '10',
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Reset': String(resetTime),
      },
    }
  );
}

async function handleSegmentedEntryForm(
  body: {
    intent: 'live' | 'invest' | 'signature';
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    formData: unknown;
    emailContent?: string;
  },
  clientIP: string,
  rateLimit: { remaining: number; resetTime: number }
) {
  try {
    const leadResult = await storeLead({
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email.toLowerCase(),
      phone: body.phone,
      formType: 'segmented-entry',
      formSource: 'homepage',
      formData: {
        intent: body.intent,
        formData: body.formData,
      },
      clientIP,
    });

    if (!leadResult.success) {
      console.error('Failed to store lead in database:', leadResult.error);
    }

    const emailResult = await sendFormSubmissionEmail({
      formType: 'segmented-entry',
      intent: body.intent,
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email.toLowerCase(),
      phone: body.phone,
      message: `New ${body.intent} inquiry from ${body.firstName} ${body.lastName}`,
      formData: body.formData as FormSubmissionData,
      emailContent: body.emailContent ? sanitizeHTML(body.emailContent) : undefined,
    });

    if (leadResult.success && leadResult.leadId) {
      await updateLeadEmailStatus(leadResult.leadId, emailResult.success, emailResult.error);
    }

    if (!emailResult.success) {
      console.error('Failed to send segmented entry email:', emailResult.error);
      return NextResponse.json({ error: 'Failed to send email. Please try again.' }, { status: 500 });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Segmented entry form submitted successfully',
        messageId: emailResult.messageId,
      },
      {
        status: 200,
        headers: {
          'X-RateLimit-Limit': '10',
          'X-RateLimit-Remaining': String(rateLimit.remaining),
          'X-RateLimit-Reset': String(rateLimit.resetTime),
        },
      }
    );
  } catch (error) {
    console.error('Segmented entry form submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const clientIP = getClientIP(request);
  try {
    const rateLimit = await limitContact(clientIP);
    if (!rateLimit.success) {
      return rateLimitResponse(rateLimit.resetTime);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON in request body' }, { status: 400 });
    }

    if (body && typeof body === 'object' && (body as { formType?: string }).formType === 'segmented-entry') {
      const parsed = segmentedEntrySchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: firstFormError(parsed.error) }, { status: 400 });
      }
      return handleSegmentedEntryForm(
        { ...parsed.data, formData: parsed.data.formData ?? {} },
        clientIP,
        rateLimit
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: firstFormError(parsed.error) }, { status: 400 });
    }

    const data = parsed.data;
    const formSource = data.formSource?.trim() || 'contact-page';
    if (!isAllowedContactFormSource(formSource)) {
      return NextResponse.json({ error: 'Invalid form source' }, { status: 400 });
    }

    const email = data.email?.trim() || '';
    const propertyName = data.propertyTitle || data.propertyName || undefined;
    const propertyLocation = data.propertyLocation || undefined;
    const propertySlug = data.propertySlug || undefined;
    const locationPreference = data.locationPreference || undefined;

    const leadResult = await storeLead({
      firstName: data.firstName,
      lastName: data.lastName || "Not Provided",
      email: email ? email.toLowerCase() : undefined,
      phone: data.phone,
      formType: 'contact',
      formSource,
      propertyName,
      propertyLocation,
      propertySlug,
      formData: {
        message: data.message,
        ...(propertyName && { propertyTitle: propertyName }),
        ...(propertyLocation && { propertyLocation }),
        ...(locationPreference && { locationPreference }),
      },
      clientIP,
    });

    if (!leadResult.success) {
      console.error('Failed to store lead in database:', leadResult.error);
    }

    let emailResult: EmailResult = { success: true };
    if (email) {
      emailResult = await sendFormSubmissionEmail({
        formType: 'contact',
        firstName: data.firstName,
        lastName: data.lastName || "Not Provided",
        email: email.toLowerCase(),
        phone: data.phone,
        message: data.message,
      });
    }

    if (leadResult.success && leadResult.leadId) {
      await updateLeadEmailStatus(leadResult.leadId, emailResult.success, emailResult.error);
    }

    if (!emailResult.success) {
      console.error('Failed to send email:', emailResult.error);
      return NextResponse.json({ error: 'Failed to send email. Please try again.' }, { status: 500 });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Contact form submitted successfully',
        messageId: emailResult.messageId,
      },
      { status: 200 }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Contact form submission error:', {
      message: errorMessage,
      timestamp: new Date().toISOString(),
      clientIP,
    });
    return NextResponse.json(
      {
        error:
          process.env.NODE_ENV === 'production'
            ? 'Internal server error. Please try again later.'
            : errorMessage,
      },
      { status: 500 }
    );
  }
}

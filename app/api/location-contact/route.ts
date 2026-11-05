import { NextRequest, NextResponse } from 'next/server';
import { sendFormSubmissionEmail } from '@/lib/email-service';
import { getClientIP } from '@/lib/security';
import { storeLead, updateLeadEmailStatus } from '@/lib/lead-service';
import { checkDistributedRateLimit } from '@/lib/redis-rate-limit';
import { firstFormError, locationContactSchema, splitPersonName } from '@/lib/public-form-schemas';

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const clientIP = getClientIP(request);
    const rateLimit = await checkDistributedRateLimit(`location-contact:${clientIP}`, {
      maxRequests: 10,
      windowMs: 60_000,
    });
    if (!rateLimit.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a moment before trying again.' },
        { status: 429 }
      );
    }

    // Parse request body
    let body;
    try {
      body = await request.json();
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      );
    }
    
    // Extract and validate fields
    const parsed = locationContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: firstFormError(parsed.error) }, { status: 400 });
    }

    const { name, phone, message, location, locationDisplayName } = parsed.data;
    const { firstName, lastName } = splitPersonName(name);
    const sanitizedPhone = phone;
    const sanitizedMessage = message;
    const sanitizedLocation = location;
    const sanitizedLocationDisplay = locationDisplayName || sanitizedLocation;

    // Create full message with location context
    const fullMessage = `Location: ${sanitizedLocationDisplay}\n\n${sanitizedMessage}`;

    // Store lead in database first
    const leadResult = await storeLead({
      firstName: firstName,
      lastName: lastName,
      phone: sanitizedPhone,
      formType: 'location-contact',
      formSource: 'location-page-footer-cta',
      locationSlug: sanitizedLocation,
      propertyLocation: sanitizedLocationDisplay,
      formData: {
        message: sanitizedMessage,
        location: sanitizedLocation,
        locationDisplayName: sanitizedLocationDisplay,
      },
      clientIP: clientIP,
    });

    // Log if lead storage failed (but continue with email)
    if (!leadResult.success) {
      console.error('Failed to store lead in database:', leadResult.error);
    }

    // Send email (even if DB storage fails, still try to send email)
    const emailResult = await sendFormSubmissionEmail({
      formType: 'contact',
      firstName: firstName,
      lastName: lastName,
      email: `location-form-${sanitizedLocation}@celesteabode.com`, // Placeholder email
      phone: sanitizedPhone,
      message: fullMessage
    });

    // Update lead email status if lead was stored
    if (leadResult.success && leadResult.leadId) {
      await updateLeadEmailStatus(
        leadResult.leadId,
        emailResult.success,
        emailResult.error
      );
    }

    if (!emailResult.success) {
      console.error('Failed to send email:', emailResult.error);
      return NextResponse.json(
        { error: 'Failed to send email. Please try again.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Contact form submitted successfully',
        messageId: emailResult.messageId 
      },
      { status: 200 }
    );

  } catch (error) {
    // Enhanced error logging
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const errorStack = error instanceof Error ? error.stack : undefined;
    
    console.error('Location contact form submission error:', {
      message: errorMessage,
      stack: errorStack,
      timestamp: new Date().toISOString(),
      clientIP: getClientIP(request),
    });

    return NextResponse.json(
      { 
        error: process.env.NODE_ENV === 'production' 
          ? 'Internal server error. Please try again later.' 
          : errorMessage 
      },
      { status: 500 }
    );
  }
}


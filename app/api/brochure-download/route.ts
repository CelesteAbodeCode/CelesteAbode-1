import { NextRequest, NextResponse } from 'next/server';
import { sendFormSubmissionEmail } from '@/lib/email-service';
import { getClientIP } from '@/lib/security';
import { storeLead, updateLeadEmailStatus } from '@/lib/lead-service';
import { checkDistributedRateLimit } from '@/lib/redis-rate-limit';
import { getSupabaseAdminClient } from '@/lib/supabase-server';
import { isAllowedAssetUrl } from '@/lib/allowed-asset-url';
import { brochureDownloadSchema, firstFormError, splitPersonName } from '@/lib/public-form-schemas';

async function resolveDownloadUrl(slug: string | undefined, requested: string, floorPlans: boolean): Promise<string | null> {
  if (!floorPlans && slug) {
    const supabase = getSupabaseAdminClient();
    const { data } = await supabase
      .from('properties_v3')
      .select('brochure_url')
      .eq('slug', slug)
      .eq('is_published', true)
      .maybeSingle();
    const stored = typeof data?.brochure_url === 'string' ? data.brochure_url.trim() : '';
    if (stored.startsWith('https://')) return stored;
  }
  if (requested.startsWith('https://') && isAllowedAssetUrl(requested)) return requested;
  return null;
}

export async function POST(request: NextRequest) {
  try {
    const clientIPForLimit = getClientIP(request);
    const rateLimit = await checkDistributedRateLimit(`brochure:${clientIPForLimit}`, {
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

    const parsed = brochureDownloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: firstFormError(parsed.error) }, { status: 400 });
    }

    const { name, phone, email, propertyName, propertySlug, brochureUrl, downloadUrl: requestedDownloadUrl, purpose } = parsed.data;
    const isFloorPlans = purpose === 'floor-plans';
    const requestedResource = (requestedDownloadUrl || brochureUrl || '').trim();
    const slug = propertySlug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(propertySlug) ? propertySlug : undefined;
    const resourceUrl = await resolveDownloadUrl(slug, requestedResource, isFloorPlans);
    if (!resourceUrl) {
      return NextResponse.json(
        { error: isFloorPlans ? 'Floor plan URL not available' : 'Brochure URL not available' },
        { status: 400 }
      );
    }

    const rawEmail = email?.trim() || '';
    const sanitizedPhone = phone;
    const { firstName, lastName } = splitPersonName(name);

    const clientIP = getClientIP(request);

    // Store lead in database first
    const leadResult = await storeLead({
      firstName: firstName,
      lastName: lastName,
      ...(rawEmail ? { email: rawEmail.trim().toLowerCase() } : {}),
      phone: sanitizedPhone.trim(),
      formType: 'contact',
      formSource: isFloorPlans
        ? (propertyName ? `property-floor-plans:${propertyName}` : 'property-floor-plans')
        : (propertyName ? `property-brochure-download:${propertyName}` : 'property-brochure-download'),
      propertyName: propertyName,
      propertySlug: propertySlug || undefined,
      formData: isFloorPlans
        ? {
            floorPlanUrl: resourceUrl,
            action: 'floor-plans-download',
            propertyName: propertyName,
          }
        : {
            brochureUrl: resourceUrl,
            action: 'brochure-download',
            propertyName: propertyName,
          },
      clientIP: clientIP,
    });

    // Log if lead storage failed (but continue with email and download)
    if (!leadResult.success) {
      console.error('Failed to store lead in database:', leadResult.error);
    }

    // Send email notification
    const emailResult = await sendFormSubmissionEmail({
      formType: isFloorPlans ? "floor-plans-download" : "brochure-download",
      firstName: firstName,
      lastName: lastName || "",
      ...(rawEmail ? { email: rawEmail.trim().toLowerCase() } : {}),
      phone: sanitizedPhone.trim(),
      message: isFloorPlans
        ? `Floor plans download request for ${propertyName}`
        : `Brochure download request for ${propertyName}`,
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
      console.error('Failed to send brochure download email:', emailResult.error);
      // Still allow download even if email fails
    }

    // Use the R2 public URL directly (already provided in brochureUrl)
    // The brochureUrl should be the public R2 URL from Cloudflare R2
    let downloadUrl = '';
    
    if (resourceUrl && resourceUrl.startsWith('http')) {
      // Use the provided R2 public URL directly
      downloadUrl = resourceUrl;
    } else {
      // If no URL provided, return error
      return NextResponse.json(
        { error: isFloorPlans ? 'Floor plan URL not available' : 'Brochure URL not available' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { 
        success: true,
        message: 'Brochure download request processed successfully',
        downloadUrl: downloadUrl,
        messageId: emailResult.messageId 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Brochure download error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { sendFormSubmissionEmail } from "@/lib/email-service";
import { getClientIP } from "@/lib/security";
import { storeLead, updateLeadEmailStatus } from "@/lib/lead-service";
import { checkDistributedRateLimit } from "@/lib/redis-rate-limit";
import { chatbotFormSchema, firstFormError } from "@/lib/public-form-schemas";

export async function POST(request: NextRequest) {
  try {
    // Enhanced rate limiting using security utility
    const clientIP = getClientIP(request);
    const rateLimit = await checkDistributedRateLimit(`chatbot:${clientIP}`, {
      maxRequests: 5,
      windowMs: 60000,
    });
    
    if (!rateLimit.success) {
      return NextResponse.json(
        { 
          error: "Too many requests. Please wait a moment before trying again.",
          retryAfter: Math.ceil((rateLimit.resetTime - Date.now()) / 1000)
        },
        { 
          status: 429,
          headers: {
            'Retry-After': String(Math.ceil((rateLimit.resetTime - Date.now()) / 1000)),
            'X-RateLimit-Limit': '5',
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': String(rateLimit.resetTime),
          }
        }
      );
    }

    // Parse and validate request body
    let body;
    try {
      body = await request.json();
    } catch (error) {
      return NextResponse.json(
        { error: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    const parsed = chatbotFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: firstFormError(parsed.error) }, { status: 400 });
    }

    const {
      userIntent,
      propertyType,
      preferredLocation,
      budgetRange,
      bhkPreference,
      commercialUse,
      timeline,
      leadScore,
      wantsVirtualTour,
      wantsPriceComparison,
      wantsBestProjects,
      wantsExpertCall,
      userName,
      phoneNumber,
      contactPreference,
      email,
    } = parsed.data;

    const sanitizedName = userName;
    const sanitizedPhone = phoneNumber;
    const nameParts = sanitizedName.split(" ");
    const firstName = nameParts[0] || sanitizedName;
    const lastName = nameParts.slice(1).join(" ") || "Not Provided";

    const ts = new Date();
    const timestamp = ts.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    });

    const lines: string[] = [];
    lines.push(`Intent: ${userIntent || "N/A"}`);
    lines.push(`Property Type: ${propertyType || "N/A"}`);
    lines.push(`Location: ${preferredLocation || "N/A"}`);
    lines.push(`Budget: ${budgetRange || "N/A"}`);
    if (bhkPreference) lines.push(`BHK Preference: ${bhkPreference}`);
    if (commercialUse) lines.push(`Commercial Use: ${commercialUse}`);
    lines.push(`Timeline: ${timeline || "N/A"}`);
    if (leadScore) lines.push(`Lead Score: ${leadScore}`);
    lines.push(
      `Requested: Virtual Tour: ${wantsVirtualTour ? "Yes" : "No"}, Shortlisted Options with Guidance: ${
        wantsPriceComparison ? "Yes" : "No"
      }, Best Projects: ${wantsBestProjects ? "Yes" : "No"}, Expert Call: ${
        wantsExpertCall ? "Yes" : "No"
      }`
    );
    lines.push(`Contact Preference: ${contactPreference || "N/A"}`);
    lines.push(`User Email (if shared): ${email || "Not provided"}`);
    lines.push(`Source: Website Chatbot`);
    lines.push(`Date & Time: ${timestamp}`);

    const message = `New chatbot lead received via website chatbot. See structured details below.`;

    const clientEmail = email?.trim() || "";

    // Get page URL from referer header if available
    const referer = request.headers.get('referer') || undefined;
    const pageUrl = referer ? new URL(referer).pathname : undefined;

    // Store lead in database first
    const leadResult = await storeLead({
      firstName,
      lastName,
      email: clientEmail ? clientEmail.toLowerCase() : undefined,
      phone: sanitizedPhone,
      formType: 'chatbot',
      formSource: 'website-chatbot',
      pageUrl,
      formData: {
        userIntent,
        propertyType,
        preferredLocation,
        budgetRange,
        bhkPreference,
        commercialUse,
        timeline,
        leadScore,
        wantsVirtualTour: !!wantsVirtualTour,
        wantsPriceComparison: !!wantsPriceComparison,
        wantsBestProjects: !!wantsBestProjects,
        wantsExpertCall: !!wantsExpertCall,
        contactPreference,
        timestamp,
      },
      leadScore: leadScore || undefined,
      clientIP: clientIP,
    });

    // Log if lead storage failed (but continue with email)
    if (!leadResult.success) {
      console.error('Failed to store lead in database:', leadResult.error);
    }

    // Send email (even if DB storage fails, still try to send email)
    const emailResult = await sendFormSubmissionEmail({
      formType: "chatbot",
      firstName,
      lastName,
      email: clientEmail ? clientEmail.toLowerCase() : "", // optional for chatbot; server will handle empty
      phone: sanitizedPhone,
      message,
      chatbotUserIntent: userIntent,
      chatbotPropertyType: propertyType,
      chatbotPreferredLocation: preferredLocation,
      chatbotBudgetRange: budgetRange,
      chatbotBhkPreference: bhkPreference,
      chatbotCommercialUse: commercialUse,
      chatbotTimeline: timeline,
      chatbotLeadScore: leadScore,
      chatbotWantsVirtualTour: !!wantsVirtualTour,
      chatbotWantsShortlist: !!wantsPriceComparison,
      chatbotWantsBestProjects: !!wantsBestProjects,
      chatbotWantsExpertCall: !!wantsExpertCall,
      chatbotContactPreference: contactPreference,
      chatbotClientEmail: clientEmail || undefined,
      chatbotSource: "Website Chatbot",
      chatbotTimestamp: timestamp,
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
      console.error("Failed to send chatbot email:", emailResult.error);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Chatbot data received",
      },
      { 
        status: 200,
        headers: {
          'X-RateLimit-Limit': '5',
          'X-RateLimit-Remaining': String(rateLimit.remaining),
          'X-RateLimit-Reset': String(rateLimit.resetTime),
        }
      }
    );
  } catch (error) {
    // Enhanced error logging
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const errorStack = error instanceof Error ? error.stack : undefined;
    
    console.error("Chatbot API error:", {
      message: errorMessage,
      stack: errorStack,
      timestamp: new Date().toISOString(),
      clientIP: getClientIP(request),
    });

    // In production, send to error monitoring service
    if (process.env.NODE_ENV === 'production') {
      // TODO: Send to error monitoring service (e.g., Sentry, LogRocket)
    }

    return NextResponse.json(
      { 
        error: process.env.NODE_ENV === 'production' 
          ? "Internal server error. Please try again later." 
          : errorMessage 
      },
      { status: 500 }
    );
  }
}


import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase-server";
import { supabaseV3ToProperty } from "@/lib/supabase-property-mapper";
import { checkRateLimit, getRateLimitIdentifier, RATE_LIMITS } from "@/lib/rate-limit";
import { addLocationSlugToProperties } from "@/lib/property-location-helper";

// Query timeout: 10 seconds
const QUERY_TIMEOUT = 10000;

// GET - Published properties for the public site.
export async function GET(request: NextRequest) {
  try {
    // Rate limiting for public endpoint
    const rateLimitId = getRateLimitIdentifier(request);
    const rateLimit = checkRateLimit(rateLimitId, RATE_LIMITS.PUBLIC);
    if (!rateLimit.success) {
      return NextResponse.json(
        { error: rateLimit.error },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Remaining': rateLimit.remaining.toString(),
            'X-RateLimit-Reset': new Date(rateLimit.resetTime).toISOString(),
          },
        }
      );
    }

    // Service role stays until the published-only anon policy in
    // sql/security-rls-lockdown-2026-11.sql is applied. The filter below
    // keeps the one unpublished project off the public homepage.
    const supabase = getSupabaseAdminClient();

    const queryPromise = supabase
      .from("properties_v3")
      .select(
        "id, slug, project_name, developer, location, location_id, locality_id, project_status, description, hero_image, hero_image_alt, featured, is_published, created_at, updated_at"
      )
      .eq("is_published", true)
      .order("featured", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false }); // Newest first

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Query timeout")), QUERY_TIMEOUT)
    );

    const { data, error } = await Promise.race([queryPromise, timeoutPromise]);

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Failed to fetch properties", details: error.message },
        { status: 500 }
      );
    }

    // Published rows only. Drafts stay on the admin properties API.
    const properties = (data || []).map((prop) => {
      try {
        return supabaseV3ToProperty(prop as any);
      } catch (err) {
        console.error(`Error mapping property:`, err);
        return null;
      }
    }).filter((prop): prop is NonNullable<typeof prop> => prop !== null);
    
    // Add locationSlug to all properties
    const propertiesWithLocation = await addLocationSlugToProperties(properties, supabase);

    return NextResponse.json(
      { properties: propertiesWithLocation },
      {
        headers: {
          'X-RateLimit-Remaining': rateLimit.remaining.toString(),
          'X-RateLimit-Reset': new Date(rateLimit.resetTime).toISOString(),
          'Cache-Control': 'no-cache, no-store, must-revalidate',
        },
      }
    );
  } catch (error) {
    console.error("Error fetching properties:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}


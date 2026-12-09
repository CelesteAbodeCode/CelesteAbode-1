import { getSupabaseAdminClient } from "@/lib/supabase-server";
import { supabaseV3ToProperty } from "@/lib/supabase-property-mapper";
import { fetchLocalitiesByLocationId } from "@/lib/fetch-localities";
import { getFeaturedStaticPropertiesForLocation } from "@/lib/featured-static-properties";
import type { Property } from "@/types/property";

const LISTING_SELECT =
  "id, slug, project_name, developer, location, location_id, locality_id, property_type, project_status, description, hero_image, hero_image_alt, featured, is_published, created_at, updated_at, images, amenities";

export type LocationListingPropertyTypeFilter = "all" | "apartments" | "residential" | "commercial";

export function propertyMatchesListingTypeFilter(
  property: Pick<Property, "propertyType">,
  filter: LocationListingPropertyTypeFilter
): boolean {
  if (filter === "all") return true;
  if (filter === "apartments") return property.propertyType === "Apartment/Flats";
  if (filter === "residential") {
    return property.propertyType === "Apartment/Flats" || property.propertyType === "Villas";
  }
  if (filter === "commercial") return property.propertyType === "Commercial";
  return true;
}

export function isListedFeatured(property: { featured?: boolean | null }): boolean {
  return property.featured === true;
}

/**
 * Database content wins when the same slug exists in both lists.
 * Only the admin featured flag counts. Hardcoded pages are ordered by createdAt
 * with every other non-featured project. Featured projects (newest first) lead,
 * then the rest by createdAt. Each page is at most `limit` cards.
 */
export function paginatePropertiesByCreatedAt<
  T extends { slug: string; createdAt?: string | null; featured?: boolean | null },
>(
  databaseProperties: T[],
  staticProperties: T[],
  offset = 0,
  limit?: number
) {
  const bySlug = new Map<string, T>();
  for (const property of staticProperties) {
    bySlug.set(property.slug, { ...property, featured: false });
  }
  for (const property of databaseProperties) {
    bySlug.set(property.slug, property);
  }

  const merged = [...bySlug.values()].sort((a, b) => {
    const featuredDelta = Number(isListedFeatured(b)) - Number(isListedFeatured(a));
    if (featuredDelta !== 0) return featuredDelta;
    const aTime = Date.parse(a.createdAt || "") || 0;
    const bTime = Date.parse(b.createdAt || "") || 0;
    if (bTime !== aTime) return bTime - aTime;
    return a.slug.localeCompare(b.slug);
  });

  const featuredCount = merged.reduce(
    (count, property) => count + (isListedFeatured(property) ? 1 : 0),
    0
  );
  const start = Math.max(0, offset);
  const end = limit == null ? merged.length : start + limit;

  return {
    properties: merged.slice(start, end),
    totalCount: merged.length,
    hasMore: end < merged.length,
    featuredCount,
    firstPageSize: limit ?? merged.length,
  };
}

export async function fetchLocationListingData(
  locationSlug: string,
  options: { propertyTypeFilter?: LocationListingPropertyTypeFilter; limit?: number } = {}
) {
  const { propertyTypeFilter = "all", limit = 6 } = options;
  const supabase = getSupabaseAdminClient();

  const { data: locationData } = await supabase
    .from("locations_v2")
    .select("id, slug")
    .eq("slug", locationSlug)
    .eq("is_published", true)
    .single();

  if (!locationData?.id) {
    return {
      location: null as { id: string; slug: string } | null,
      localities: [] as Array<{ value: string; label: string }>,
      properties: [] as Property[],
      totalCount: 0,
    };
  }

  const localities = await fetchLocalitiesByLocationId(locationData.id);

  let propertiesQuery = supabase
    .from("properties_v3")
    .select(LISTING_SELECT)
    .eq("location_id", locationData.id)
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (propertyTypeFilter === "apartments") {
    propertiesQuery = propertiesQuery.eq("property_type", "Apartment/Flats");
  } else if (propertyTypeFilter === "residential") {
    propertiesQuery = propertiesQuery.in("property_type", ["Apartment/Flats", "Villas"]);
  } else if (propertyTypeFilter === "commercial") {
    propertiesQuery = propertiesQuery.eq("property_type", "Commercial");
  }

  const { data: propertiesData, error } = await propertiesQuery;

  if (error) {
    console.error(`Error fetching properties for location "${locationSlug}":`, error);
  }

  const dbProperties: Property[] = (propertiesData || []).map((prop) => {
    const property = supabaseV3ToProperty(prop);
    return {
      ...property,
      locationSlug: locationData.slug,
    };
  });

  const featuredStatic = getFeaturedStaticPropertiesForLocation(locationSlug).filter((p) =>
    propertyMatchesListingTypeFilter(p, propertyTypeFilter)
  );

  const merged = paginatePropertiesByCreatedAt(dbProperties, featuredStatic, 0, limit);
  const properties = merged.properties;
  const totalCount = merged.totalCount;

  return {
    location: locationData,
    localities,
    properties,
    totalCount,
  };
}

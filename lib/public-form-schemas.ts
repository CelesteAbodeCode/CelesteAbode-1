import { z } from "zod";
import { isValidEmail, isValidName, isValidPhone } from "@/lib/security";

/** Reject markup. Real form copy does not include tags. */
export function hasNoMarkup(value: string): boolean {
  return !/[<>]/.test(value) && !/javascript\s*:/i.test(value) && !/\bon\w+\s*=/i.test(value);
}

const plain = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .refine(hasNoMarkup, "This field cannot include HTML");

const requiredPlain = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine(hasNoMarkup, "This field cannot include HTML");

const STATIC_FORM_SOURCES = new Set([
  "contact-page",
  "homepage",
  "homepage-footer-cta",
  "consultation",
  "property-page-footer-cta",
  "property-page-sticky-sidebar",
  "property-page-demo-layout-sidebar",
  "property-page-fusion-vasundhara",
  "demo-property-sobha-rivana",
  "property-gallery-unlock",
]);

export function isAllowedContactFormSource(value: string): boolean {
  if (STATIC_FORM_SOURCES.has(value)) return true;
  return /^property-page-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length <= 120;
}

const optionalEmail = z
  .string()
  .trim()
  .max(255)
  .refine((value) => value === "" || isValidEmail(value), "Invalid email format")
  .optional();

const personName = z
  .string()
  .trim()
  .min(2)
  .max(50)
  .refine((value) => isValidName(value), "Invalid name format");

const phoneField = z
  .string()
  .trim()
  .max(20)
  .refine((value) => isValidPhone(value), "Invalid phone format");

export const contactFormSchema = z
  .object({
    firstName: personName,
    lastName: z.union([personName, z.literal("")]).optional(),
    email: optionalEmail,
    phone: phoneField,
    message: requiredPlain(10, 5000),
    formSource: z.string().trim().max(120).optional(),
    propertyTitle: plain(300).optional(),
    propertyName: plain(300).optional(),
    propertyLocation: plain(300).optional(),
    propertySlug: z
      .string()
      .trim()
      .max(160)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid property")
      .optional()
      .or(z.literal("")),
    locationPreference: plain(200).optional(),
    source: plain(80).optional(),
  })
  .strip();

function plainTree(value: unknown, depth = 0): boolean {
  if (depth > 6) return false;
  if (value == null || typeof value === "number" || typeof value === "boolean") return true;
  if (typeof value === "string") return value.length <= 4000 && hasNoMarkup(value);
  if (Array.isArray(value)) return value.length <= 40 && value.every((item) => plainTree(item, depth + 1));
  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length > 40) return false;
    return entries.every(([key, item]) => key.length <= 80 && hasNoMarkup(key) && plainTree(item, depth + 1));
  }
  return false;
}

export const segmentedEntrySchema = z
  .object({
    formType: z.literal("segmented-entry"),
    intent: z.enum(["live", "invest", "signature"]),
    firstName: personName,
    lastName: personName,
    email: z.string().trim().max(255).refine((value) => isValidEmail(value), "Invalid email format"),
    phone: phoneField,
    message: plain(500).optional(),
    formData: z.unknown().refine(plainTree, "This form contains unsupported characters"),
    emailContent: z.string().max(50000).optional(),
  })
  .strip();

export const chatbotFormSchema = z
  .object({
    userName: personName,
    phoneNumber: phoneField,
    email: optionalEmail,
    userIntent: plain(200).optional(),
    propertyType: plain(120).optional(),
    preferredLocation: plain(200).optional(),
    budgetRange: plain(120).optional(),
    bhkPreference: plain(80).optional(),
    commercialUse: plain(120).optional(),
    timeline: plain(120).optional(),
    leadScore: z.enum(["HOT", "WARM", "COLD", "High"]).optional(),
    wantsVirtualTour: z.boolean().optional(),
    wantsPriceComparison: z.boolean().optional(),
    wantsBestProjects: z.boolean().optional(),
    wantsExpertCall: z.boolean().optional(),
    contactPreference: z
      .enum(["WhatsApp only", "Email + WhatsApp", "WhatsApp & Call", "Email"])
      .optional(),
  })
  .strip();

export const advisorySessionSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2)
      .max(80)
      .regex(/^[a-zA-Z\s\-'.]+$/, "Invalid name format"),
    email: z.string().trim().max(255).refine((value) => isValidEmail(value), "Invalid email format"),
    phone: phoneField,
    budget: z.enum(["1-1.5-cr", "1.5-2-cr", "2-3-cr", "3-5-cr", "5-10-cr", "10-cr-plus"]),
    propertyType: z.enum(["apartment", "villa", "plot", "commercial", "investment"]),
    timeline: z.enum(["immediate", "short", "medium", "long"]),
    location: plain(200).optional(),
    message: plain(5000).optional(),
  })
  .strip();

export const locationContactSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2)
      .max(80)
      .regex(/^[a-zA-Z\s\-'.]+$/, "Invalid name format"),
    phone: phoneField,
    message: requiredPlain(10, 5000),
    location: z
      .string()
      .trim()
      .min(1)
      .max(80)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid location"),
    locationDisplayName: plain(200).optional(),
  })
  .strip();

export const brochureDownloadSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2)
      .max(80)
      .regex(/^[a-zA-Z\s\-'.]+$/, "Invalid name format"),
    phone: phoneField,
    email: optionalEmail,
    propertyName: requiredPlain(1, 300),
    propertySlug: z.string().trim().max(160).optional().or(z.literal("")),
    brochureUrl: z.string().trim().max(2048).optional(),
    downloadUrl: z.string().trim().max(2048).optional(),
    purpose: z.enum(["floor-plans", "brochure"]).optional(),
  })
  .strip();

export const consultationSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2)
      .max(80)
      .regex(/^[a-zA-Z\s\-'.]+$/, "Invalid name format"),
    email: z.string().trim().max(255).refine((value) => isValidEmail(value), "Invalid email format"),
    phone: phoneField,
    propertyType: requiredPlain(1, 80),
    budget: requiredPlain(1, 80),
    timeline: requiredPlain(1, 80),
    message: plain(5000).optional(),
  })
  .strip();

export function firstFormError(error: z.ZodError): string {
  return error.issues[0]?.message || "Invalid form details";
}

export function splitPersonName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  const firstName = parts[0] || fullName.trim();
  const lastName = parts.slice(1).join(" ") || "Not Provided";
  return { firstName, lastName };
}

"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, ImageIcon, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { isValidName, isValidPhone, sanitizeInput } from "@/lib/security";

function storageKey(slug: string) {
  return `celeste-gallery-unlocked:${slug}`;
}

export function ProjectGalleryLeadGate({
  projectName,
  propertySlug,
  propertyLocation,
  children,
}: {
  projectName: string;
  propertySlug: string;
  propertyLocation?: string;
  children: ReactNode;
}) {
  const [unlocked, setUnlocked] = useState(false);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey(propertySlug)) === "1") {
        setUnlocked(true);
      }
    } catch {
      /* ignore */
    }
  }, [propertySlug]);

  const resetForm = () => {
    setName("");
    setPhone("");
    setPhoneError("");
    setSubmitError("");
  };

  const handlePhoneChange = (v: string) => {
    const filtered = v.replace(/[^0-9+\s\-()]/g, "");
    setPhone(filtered);
    if (submitError) setSubmitError("");
    if (filtered.trim() && !isValidPhone(filtered)) {
      setPhoneError("Enter a valid phone number");
    } else {
      setPhoneError("");
    }
  };

  const handleOpenChange = (next: boolean) => {
    if (isSubmitting) return;
    setOpen(next);
    if (!next) resetForm();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName || !trimmedPhone) {
      setSubmitError("Name and phone are required.");
      return;
    }
    const parts = trimmedName.split(/\s+/);
    const firstName = sanitizeInput(parts[0] || trimmedName);
    const lastName = sanitizeInput(parts.slice(1).join(" ") || "Not Provided");
    if (!isValidName(firstName) || !isValidName(lastName)) {
      setSubmitError("Please enter a valid name.");
      return;
    }
    if (!isValidPhone(trimmedPhone)) {
      setPhoneError("Enter a valid phone number");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          phone: sanitizeInput(trimmedPhone),
          message: `Asked to view the project gallery for ${projectName}${
            propertyLocation ? ` (${propertyLocation})` : ""
          }.`,
          formSource: "property-gallery-unlock",
          propertyTitle: projectName,
          propertyLocation,
          propertySlug,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(typeof data.error === "string" ? data.error : "Something went wrong. Try again.");
        return;
      }
      try {
        sessionStorage.setItem(storageKey(propertySlug), "1");
      } catch {
        /* ignore */
      }
      setOpen(false);
      resetForm();
      setUnlocked(true);
    } catch {
      setSubmitError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (unlocked) return <>{children}</>;

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl md:rounded-3xl">
        <div className="pointer-events-none select-none blur-md brightness-[0.55]" aria-hidden>
          {children}
        </div>
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 p-4">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#CBB27A] px-8 py-3.5 text-base font-bold text-[#0f1112] shadow-lg transition hover:bg-[#d4c48a] sm:px-10 sm:py-4 sm:text-lg"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            View Project&apos;s Gallery
            <ArrowRight className="h-6 w-6" aria-hidden />
          </button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-[440px]">
          <DialogHeader>
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black">
                <ImageIcon className="h-6 w-6 text-white" aria-hidden />
              </div>
              <div>
                <DialogTitle className="text-2xl font-bold text-gray-900">View Project&apos;s Gallery</DialogTitle>
                <DialogDescription className="mt-1 text-sm text-gray-600">
                  Share your name and number to open the photos for {projectName}.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4" style={{ fontFamily: "Poppins, sans-serif" }}>
            <div className="space-y-2">
              <label htmlFor="gallery-lead-name" className="text-sm font-semibold text-gray-700">
                Name
              </label>
              <input
                id="gallery-lead-name"
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
                className="h-11 w-full rounded-xl border-2 border-gray-200 px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#CBB27A] focus:outline-none focus:ring-2 focus:ring-[#CBB27A]/20"
                placeholder="Your full name"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="gallery-lead-phone" className="text-sm font-semibold text-gray-700">
                Phone
              </label>
              <input
                id="gallery-lead-phone"
                type="tel"
                name="phone"
                value={phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                required
                inputMode="tel"
                autoComplete="tel"
                className={`h-11 w-full rounded-xl border-2 px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#CBB27A]/20 ${
                  phoneError
                    ? "border-red-400 focus:border-red-400"
                    : "border-gray-200 focus:border-[#CBB27A]"
                }`}
                placeholder="Mobile number"
              />
              {phoneError ? <p className="text-xs text-red-500">{phoneError}</p> : null}
            </div>
            {submitError ? <p className="text-sm text-red-500">{submitError}</p> : null}
            <button
              type="submit"
              disabled={isSubmitting || !name.trim() || !phone.trim()}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#CBB27A] px-4 text-sm font-bold text-[#0f1112] transition hover:bg-[#d4c48a] disabled:opacity-60"
            >
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
              View Project&apos;s Gallery
              {isSubmitting ? null : <ArrowRight className="h-5 w-5" aria-hidden />}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

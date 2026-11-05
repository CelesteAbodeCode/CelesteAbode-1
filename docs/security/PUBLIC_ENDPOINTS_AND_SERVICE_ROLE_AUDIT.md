# Security audit: public endpoints, service role, and admin login

Date: 6 November 2026  
Scope: this repository (Next.js app routes, `lib/`, `middleware.ts`, `next.config.mjs`).  
This document is an analysis and a change list. No application code was modified for it.

The lead rows from 5 November 2026 fit the pattern in section 3. A caller does not need the Supabase service-role key or an admin session. Public `POST` handlers insert the row themselves, using the key that only the server holds.

---

## 1. What “public” means here

An endpoint is public when the handler does not call `getCurrentUser()`, `requireAdminAuth()`, or `isPropertyListingsEditAuthorized()` before it does work.

`middleware.ts` does **not** protect `/api/*`. Its matcher skips `api`:

```168:178:middleware.ts
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico)$).*)',
  ],
};
```

The admin email check in middleware applies to `/admin` pages only. API authorization is whatever each route implements.

---

## 2. Public endpoints

### 2.1 Lead and email writers (same class as the reported issue)

These accept JSON from the internet and either insert into `leads` with the service-role client or send mail. None of them require a session.

| Method | Path | Auth | Rate limit | What the caller controls |
|---|---|---|---|---|
| POST | `/api/contact` | None | In-memory, 10/min per `X-Forwarded-For` | `formSource` stored as sent. `propertyTitle`, `propertyName`, `propertyLocation`, `propertySlug`, `locationPreference` stored with little or no checks. Message is passed through a character strip, not an allowlist. Segmented-entry branch stores nested `formData` and `emailContent` as sent. |
| POST | `/api/chatbot` | None | In-memory, 5/min per forwarded IP | Name and phone are checked. `userIntent`, `preferredLocation`, `budgetRange`, `timeline`, `leadScore`, and the other answers are stored raw in `form_data`. `lead_score` is whatever the client sends. `form_source` is fixed to `website-chatbot`. |
| POST | `/api/advisory-session` | None | None | Name, email, phone get a loose regex only. `budget`, `propertyType`, `timeline`, `location`, `message` go straight into `form_data` and the notification email. Uses `storeLead` (service role). |
| POST | `/api/location-contact` | None | In-memory, 10/min | Message and name are sanitized. `form_source` is fixed. `location` is still a client string and is interpolated into a placeholder address `location-form-${location}@celesteabode.com`. |
| POST | `/api/brochure-download` | None | None | `propertyName` is copied into `form_source` (`property-brochure-download:${propertyName}` or the floor-plan variant). `brochureUrl` / `downloadUrl` is echoed back as `downloadUrl` if it starts with `http`. The server does not look the file up. |
| POST | `/api/consultation` | None | None | No `storeLead`. Sends email only. No `sanitizeInput`. Loose phone regex. Fields are not length-limited before the mailer. |

This is how the November rows were created. Postman, curl, or a script calls the same URL the browser calls. The service-role key never leaves the server.

### 2.2 Public reads that use the service-role key

These are intentionally callable without login. The risk is that the service-role client bypasses row-level security, so a missing `.eq("is_published", true)` publishes data the database policy would have hidden.

| Method | Path | Published filter | Notes |
|---|---|---|---|
| GET | `/api/properties` | **No.** Comment in the handler says it returns published and unpublished. | The public homepage calls this from `components/properties-section.tsx`. Draft projects (name, developer, description, hero, `is_published`) are returned to any visitor. |
| GET | `/api/properties/all` | Yes | Still service role. Rate limit 100/min in memory. |
| GET | `/api/properties/search` | Yes | Service role. |
| GET | `/api/properties/[slug]` | Yes | `select("*")` on a published row. Service role. |
| GET | `/api/properties/by-location/[category]` | Yes | Service role. |
| GET | `/api/properties/pre-launch/search` | Static catalog in code | No service role. Rate limited. |
| GET | `/api/locations/[slug]` | Yes | Service role. No rate limit. |
| GET | `/api/property-listings` | Inventory dashboard rows plus published properties missing from that view | **No login.** Returns project, price, size, configuration, possession, towers. The page `/ca-internal-inventory-v1` is also unauthenticated; middleware only sets `noindex`. |
| GET | `/api/property-listings/locations` | Read via service role | Rate limited. |
| GET | `/api/property-listings/localities` | Read via service role | Rate limited. |
| GET | `/api/property-listings/property-types` | Read via service role | Rate limited. |
| GET | `/api/health` | N/A | Returns database, R2, and auth check status plus `process.memoryUsage()` and uptime. No auth. |
| GET | `/api/brochure-download/proxy?url=` | N/A | Server fetches the URL. Host must end with `r2.dev`, contain `cloudflarestorage.com`, or end with `supabase.co`. That is any bucket on those suffixes, not only Celeste Abode’s. No size cap, no rate limit. `filename` is reflected into `Content-Disposition`. |

### 2.3 Inventory writes (not anonymous, not admin-session either)

These use the service role after a shared secret, not after an admin login.

| Method | Path | Gate |
|---|---|---|
| POST | `/api/property-listings/configurations` | `PROPERTY_LISTINGS_EDIT_SECRET` via `x-ca-property-listings-edit-key` or `Authorization: Bearer` |
| PATCH | `/api/property-listings/configurations/[id]` | Same secret |
| DELETE | `/api/property-listings/configurations/[id]` | Same secret |
| PATCH | `/api/property-listings/[id]` | Same secret. Updates `properties_v3` prices. |
| PATCH | `/api/property-listings/properties/[propertyId]` | Same secret. Updates towers and possession. |

The comparison is a plain string equality. The secret is a long-lived password sent on every edit. Anyone who has it can change published prices without an admin account. Error responses include Supabase `error.message`.

### 2.4 Admin endpoints (session required)

Every handler under `app/api/admin/` that was reviewed calls `getCurrentUser()` or `requireAdminAuth()` before using the service role. State-changing admin routes generally also call `verifyCSRFToken`, except logout.

| Area | Methods | Session | CSRF | Service role |
|---|---|---|---|---|
| `/api/admin/auth/login` | POST | Public on purpose | No | Indirect, via Supabase Auth |
| `/api/admin/auth/logout` | POST | Yes | **No** | No |
| `/api/admin/auth/session` | GET | Yes | n/a | No |
| `/api/admin/auth/csrf` | GET | Yes | Issues token | No |
| `/api/admin/leads` | GET, PATCH | Yes | PATCH only | Yes. GET returns the full `leads` table, including phone, email, `form_data`, and `client_ip`. |
| `/api/admin/stats` | GET | Yes | n/a | Yes |
| `/api/admin/inventory-dashboard` | GET | Yes | n/a | Yes |
| `/api/admin/properties` | GET, POST | Yes | POST | Yes |
| `/api/admin/properties/[id]` | GET, PATCH, DELETE | Yes | PATCH, DELETE | Yes |
| `/api/admin/properties/draft` | POST | Yes | Yes | Yes. Redis rate limit. |
| `/api/admin/properties/[id]/finalize` | PATCH | Yes | Yes | Yes. Redis rate limit. |
| `/api/admin/properties/check-slug` | GET | Yes | n/a | Yes (`lib/supabase.ts` admin client) |
| `/api/admin/locations` | GET, POST | Yes | POST | Yes |
| `/api/admin/locations/[slug]` | GET, PUT, DELETE | Yes | PUT, DELETE | Yes |
| `/api/admin/locations/list` | GET | Yes | n/a | Yes |
| `/api/admin/localities/by-location/[locationId]` | GET | Yes | n/a | Yes. Filters `is_published`. |
| `/api/admin/upload/image` | POST | Yes | Yes | Upload to R2, not a table insert in the handler |
| `/api/admin/upload/video` | POST | Yes | Yes | R2 |
| `/api/admin/upload/pdf` | POST | Yes | Yes | R2 |
| `/api/admin/upload/location-image` | POST | Yes | Yes | R2 |
| `/api/admin/upload/signed-url` | POST | Yes | Yes | R2. Redis rate limit. |

Session here means “any valid Supabase user,” not “the support admin.” See section 4.

---

## 3. Why service role on a public route is the lead bug

`getSupabaseAdminClient()` in `lib/supabase-server.ts` uses `SUPABASE_SERVICE_ROLE_KEY` and bypasses RLS. The comment on that function says not to use it from request handlers. It is used from public request handlers anyway.

`storeLead()` always uses that client. These routes call it:

- `app/api/contact/route.ts`
- `app/api/chatbot/route.ts`
- `app/api/advisory-session/route.ts`
- `app/api/location-contact/route.ts`
- `app/api/brochure-download/route.ts`

A visitor never sends the key. The sequence is:

1. They `POST` JSON to a public URL.
2. The route checks a couple of fields (sometimes).
3. `storeLead` inserts with the server’s key.
4. Postgres accepts the insert because the service role ignores RLS.

`form_source` and `form_data` are writable wherever the handler copies `body` into `LeadData` without an allowlist. That is contact (`body.formSource` and property fields), chatbot (free-text answers and `leadScore`), advisory-session (all extra fields), and brochure-download (`propertyName` inside `form_source`, plus the URL).

`sanitizeInput` in `lib/security.ts` only deletes `<`, `>`, `javascript:`, and `on…=`, then keeps the rest up to 10,000 characters. It does not reject the request. Chatbot and advisory-session do not call it on the free-text fields before insert. The admin leads UI renders those fields as React text, so the stored `<img>` string is shown as text today. The database still holds it.

Email templates strip `<>` in the notification HTML. `mailto:` and `tel:` hrefs are not all built from escaped values. Chatbot `mailto:` uses the raw address in the attribute.

---

## 4. Admin login and session

### What is in place

- Passwords are checked by Supabase Auth (`signInWithPassword`), not by a homemade hash.
- Login body is Zod-validated (`username`, `password`).
- Failed logins: 5 attempts, then 15 minutes lock, keyed by `ip:username`, logged to `security_events`.
- Cookies `sb-access-token` and `sb-refresh-token` are `httpOnly`, `sameSite: 'strict'`, `secure` in production, path `/`. Access cookie max-age 2 hours, refresh cookie 1 day.
- `getCurrentUser()` checks the access token with `supabase.auth.getUser(accessToken)` (signature and expiry are verified by Supabase).
- CSRF token is 32 random bytes, stored `httpOnly`, compared in constant time, required on most admin writes.
- Upload routes check MIME, extension, size, and magic bytes.
- Admin HTML is `X-Frame-Options: DENY`, `nosniff`, `no-store`. Production source maps are off.
- Login page sends non-support users to `/admin/inventory`. Middleware redirects those users away from other `/admin` pages.

### Gaps

1. **API authorization ignores the support-email split.** `requireAdminAuth` and `getCurrentUser` accept every valid Supabase user. `SUPPORT_ADMIN_EMAIL` is enforced in `middleware.ts` and in the login page redirect, and middleware does not run on `/api`. An inventory-only account, or any other user that can sign in, can call `GET /api/admin/leads`, `DELETE /api/admin/properties/[id]`, and the upload routes with their session cookie. The page chrome hides those screens. The API does not.

2. **Page middleware does not verify the JWT.** `getEmailFromJwt` base64-decodes the payload and reads `email`. It does not check the signature. A forged cookie can load `/admin` HTML. Data calls still fail unless the token is real, because those call `getUser`. The forged cookie is enough to get past the page gate.

3. **Lockout and public rate limits trust `X-Forwarded-For`.** `getClientIP` uses the first forwarded address. The client can change that header unless the host overwrites it. The lockout map and the form rate-limit maps are in-process. A new instance, or a new header value, starts a fresh window. Redis limiting exists in `lib/redis-rate-limit.ts` and is used on draft, finalize, and signed-url only.

4. **Login errors from Supabase are returned to the client** (`result.error`). That can distinguish account state. The handler also rewrites a username without `@` to `${username}@admin.celesteabode.com`, which documents the account pattern. `SUPPORT_ADMIN_EMAIL` (`support@celesteabode.com`) is imported by the client login page, so it is in the public JavaScript bundle.

5. **No second factor.** Nothing in the login route or session check requires MFA.

6. **Logout does not revoke the Supabase session.** `signOut()` deletes the cookies and calls `auth.signOut()` on a new anon client that does not hold the user’s tokens. A copied access token keeps working until it expires. `getCurrentUser` also caches a valid token for 5 minutes in memory, so a revoked token can still pass on that instance.

7. **Logout has no CSRF check.** A cross-site POST can clear the cookies of a logged-in admin. Impact is forced logout, not data theft. Session cookies are `SameSite=Strict`, which already blocks most cross-site browser sends.

8. **CSRF cookie is `SameSite=Lax` while the session cookie is `Strict`.** Writes still need the header token, which is the right control. The mismatch is worth aligning when cookies are next touched.

9. **No Content-Security-Policy** anywhere in `middleware.ts` or `next.config.mjs`. `X-XSS-Protection` is set and is obsolete. If stored lead HTML is ever rendered as HTML, CSP is not there to limit where the browser can send the result.

---

## 5. Controls that already work

- Admin reads and writes under `/api/admin/*` do require a Supabase session. Anonymous callers get 401. The November payload’s `fetch('/api/admin/leads')` does not succeed as the anonymous visitor.
- Admin mutations (except logout) check a CSRF header.
- Contact and location-contact reject bad names and phones and cap message length.
- Chatbot and brochure-download reject bad phones. Email, when present, must match a basic pattern.
- Property listing mutations refuse to run when `PROPERTY_LISTINGS_EDIT_SECRET` is unset (503) and reject a wrong secret (401).
- Published-only filters exist on `/api/properties/all`, `/api/properties/search`, `/api/properties/[slug]`, `/api/properties/by-location/[category]`, and `/api/locations/[slug]`.
- File uploads reject mismatched magic bytes.
- Security events for login failure, CSRF failure, and bad admin input are written with the service role so RLS cannot drop them.
- HSTS is set in production via middleware and also in `next.config.mjs`.

---

## 6. Changes to make

Ordered by what the November leads actually demonstrated, then by what a follow-up on the same pattern can reach.

### P0 — stop untrusted writes into `leads`

1. Define one Zod schema per form. Allow only known keys. Reject unknown keys.
2. `formSource` on `/api/contact` must be an enum the server owns (`contact-page`, `homepage-footer-cta`, `property-page-footer-cta`, and the other real labels). Ignore any other value.
3. Run every free-text field on chatbot, advisory-session, brochure, and segmented-entry through a length cap, and reject HTML metacharacters instead of storing a stripped copy. Constrain `leadScore` to `HOT` | `WARM` | `COLD` or drop it and compute it on the server.
4. On brochure download, resolve `downloadUrl` from the property row on the server. Do not accept a URL from the client and echo it.
5. Add the same rate limit used by contact to advisory-session, consultation, and brochure-download. Key it from the platform’s real client IP, not the raw first `X-Forwarded-For` value. Move that limiter to the Redis helper so it survives more than one instance.
6. Put a bot check (honeypot plus a challenge) on the public writers. Rate limits alone did not stop the assessment traffic.

### P0 — service role and unpublished data

7. Filter `is_published = true` in `GET /api/properties`, or stop the public homepage from calling that route. Right now drafts are a public JSON response.
8. For public reads, use the anon client and RLS. Keep the service role for admin handlers, lead insert (after the schema in P0), security logs, and jobs.
9. Treat `GET /api/property-listings` as private. Require the same admin session as `/api/admin/inventory-dashboard`, or the edit secret if that page must stay separate. The unauthenticated page `/ca-internal-inventory-v1` should require the same gate. Path obscurity and `noindex` are not access control.
10. Narrow `/api/brochure-download/proxy` to the exact R2 hostnames in use, cap the response size, and rate-limit it.

### P1 — admin login and authorization

11. After `getCurrentUser()`, enforce role on every `/api/admin` handler. Support email (or a role claim) for full admin. Inventory users may call inventory routes only. Do not rely on middleware for this; it does not run on `/api`.
12. Verify the session JWT in middleware, or stop decoding it there and call the same `getUser` check. A base64 payload is not authentication.
13. Return a single “invalid credentials” message from login. Do not pass through `error.message` from Supabase.
14. Revoke the Supabase refresh token on logout, and drop the in-memory user cache for that access token.
15. Turn on MFA for the support account in the Supabase project. The app has no second factor of its own.
16. Move `SUPPORT_ADMIN_EMAIL` out of client components so the address is not shipped in the browser bundle. The server can return `{ role: "support" | "inventory" }` after login.

### P1 — session and header hardening

17. Add a Content-Security-Policy that fits the current scripts (analytics, embeds). Start in report-only if a strict policy would break the site.
18. Add CSRF to logout, or accept the forced-logout risk and document it. `SameSite=Strict` already covers most browsers.
19. Compare `PROPERTY_LISTINGS_EDIT_SECRET` with `timingSafeEqual`. Prefer replacing that shared secret with the admin session used everywhere else, so inventory edits are attributable to a user.
20. Restrict `/api/health` to an internal network or a secret header. It currently describes process memory and dependency status to the world.

### P2 — cleanup

21. Delete the in-route chatbot rate-limit map in `app/api/chatbot/route.ts` (`ipRateMap` / `isRateLimited`). The handler uses `checkRateLimit` from `lib/security.ts` and never calls the local one. Two limiters will drift.
22. Confirm `app/api/test-lead/route.ts` is not deployed. A workspace search listed a public `GET` that stored a lead with `formSource: 'test-endpoint'`. The file was not readable on disk during this review. If it exists in production, remove it.
23. Stop returning Supabase `error.message` / `details` from public handlers (`/api/properties`, property-listing mutations). Log them server-side.
24. Cap and charset-check `location` on `/api/location-contact` before it is placed in an email address.

---

## 7. Suggested order of work

1. Schemas and `formSource` allowlist on `/api/contact` and `/api/chatbot` (this is the issue in the attached leads).
2. The same treatment on advisory-session, brochure-download, and consultation, plus rate limits.
3. `is_published` on `GET /api/properties`.
4. Auth on `GET /api/property-listings` and `/ca-internal-inventory-v1`.
5. Role check inside `/api/admin/*`, then login error text, logout revocation, and MFA in Supabase.
6. CSP, proxy host allowlist, health endpoint lock-down.

---

## 8. Out of scope for this repo review

Supabase dashboard settings are not in git: whether public sign-up is disabled, RLS policies on `leads`, leaked-password protection, and MFA enrollment. Those should be checked in the project settings. This review also did not send live requests to production.

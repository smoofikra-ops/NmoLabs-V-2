# NmoLabs Security Review — 2026-12-16
Scope: official website repository `smoofikra-ops/NmoLabs-V-2`, production baseline commit `076c6673dd4377a7e1a0e98a8e0b03ee1847e6ce`.
This is a scoped, evidence-based code/configuration review—not a penetration test, exhaustive repository scan, or legal audit.
Status: **CHANGES IN SECURITY BRANCH ONLY — NOT APPROVED FOR PRODUCTION.**
Build validation: Blocked by Vercel daily deployment limit for the latest commit. One early preview build, containing only the first hardening commit, succeeded. It does **not** validate all subsequent changes.

| # | Control | Result | Risk/notes |
| --- | --- | --- | --- |
| 1 | Authentication | NOT VERIFIED | No authenticated flows established by reviewed files. Needs auth implementation audit. |
| 2 | Hide API keys | PARTIALLY VERIFIED | PageSpeed/Gemini and upstream script retrieved on server. Full client bundle scan pending. |
| 3 | Database access/RLS | NOT VERIFIED | Supabase/Neon env keys present; cannot infer schema, RLS or roles. |
| 4 | HTTPS/HSTS | CONFIGURED IN BRANCH | Added HSTS 180 days, without includeSubDomains pending subdomain inventory. Redirect behavior not live-tested. |
| 5 | Password hashing | NOT VERIFIED / CONDITIONAL | Identify auth provider and password storage first. |
| 6 | Server-side validation | PARTIAL CHANGE | JSON content-type, body size, origin, KYC top-level shape. Application field-level KYC schema still requires validation. |
| 7 | XSS | NOT VERIFIED | No systematic data flow or HTML injection audit completed. CSP awaits domain/script inventory. |
| 8 | Logging & monitoring | PARTIAL CHANGE | Removed sensitive KYC upstream response logging. Failed-login/admin monitoring not verified. |
| 9 | Admin route authorization | NOT VERIFIED | Must inventory admin endpoints and test server-side access. |
| 10 | Parameterized SQL | NOT VERIFIED | Query implementation not examined. |
| 11 | Environment variables | PARTIALLY VERIFIED | Names inspected; `.env*` excluded via `.gitignore`. Public-prefix keys require value classification; no secrets printed. |
| 12 | Rate limiting | PARTIAL CHANGE | Added best-effort per-instance limits to KYC, PageSpeed and voice API. **Not reliable across serverless instances**; distributed edge/WAF limiter recommended. |
| 13 | CORS | PARTIAL CHANGE | API POST checks cross-origin Origin/Fetch Metadata. No blanket wildcard headers identified in reviewed handlers. Not a complete cross-origin policy audit. |
| 14 | Security headers | CONFIGURED IN BRANCH | HSTS, no-sniff, frame deny, referrer and permissions policy. CSP not enabled until inline scripts/dependencies audited. |
| 15 | Secure cookies | NOT VERIFIED / CONDITIONAL | Inspect session provider and cookies; do not assert use of HttpOnly or SameSite without checking. |
| 16 | CSRF | PARTIAL CHANGE | Same-origin browser POST checks. Authenticated state-changing requests still require session-aware CSRF review; non-browser clients can forge Origin. |
| 17 | Reset link expiration | NOT VERIFIED / CONDITIONAL | Requires identity provider check. |
| 18 | Upload restrictions | NOT VERIFIED / CONDITIONAL | Determine whether uploads exist in deployed application. |
| 19 | Server-side prices/payment signatures | NOT VERIFIED / CONDITIONAL | No checkout workflow confirmed in reviewed files. |
| 20 | Production debug | PARTIAL CHANGE | KYC now returns generic errors and avoids logging response payloads. Entire project debug audit outstanding. |
| 21 | Vulnerable dependencies | NOT VERIFIED | npm audit / lockfile and exploitability analysis pending. No automatic major upgrades performed. |
| 22 | Unused dependencies | NOT VERIFIED | Dependency reachability review required prior to removing packages. |
| 23 | Exposed files | NOT VERIFIED | `.gitignore` covers .env, but public CDN/deployment negative-path tests not performed. |
| 24 | Git history secrets | NOT VERIFIED | Requires full history access and gitleaks/trufflehog scan; current metadata search is insufficient. |
| 25 | Revoke exposed keys | NOT ACTIONED | No confirmed leaked credential discovered. Rotate only after verifying exposure and coordinating downstream systems. |
| 26 | Full security review | PARTIAL | High-priority API/configuration controls inspected; DB/RBAC, packages, secrets history and real attack-path testing outstanding. |
| 27 | Test & report | PARTIAL | Static code changes committed; no current-commit Vercel build, functional regression, or security integration tests yet. |

## Changes staged
- `api/_security.ts`: same-origin browser Origin/Fetch Metadata checks, JSON Content-Type and body-size boundaries, best-effort per-instance rate limiting.
- `api/kyc-submit.ts`: never log raw third-party KYC output, generic error messages, URL validation, limited payload shape, timeout.
- `api/public-audit.ts` and `api/voice-normalize.ts`: apply public request checks/rate limits; diagnostic endpoint no longer reveals whether a provider key is configured.
- `vercel.json`: standard defensive response headers; CSP deferred.

## Remaining verification before approval
1. Run `npm ci && npm run lint && npm run build && npm audit --omit=dev`; review findings, do not blindly auto-fix.
2. On preview, test legitimate KYC, PageSpeed and voice form submissions; 400/403/405/413/415/429 negative paths; mobile and desktop.
3. Verify response headers, redirects and third-party media/embed compatibility, ideally with browser automation.
4. Audit DB RLS / RBAC, users/auth cookies, admin APIs, payment integrations only if present, and assets in public deployment.
5. Scan entire Git history for credentials privately, without pasting sensitive values into chat; coordinate rotation if confirmed.
6. Use shared rate limiting at platform edge or persistent store before describing public endpoints as fully rate-limited.

Do not merge or deploy this branch to production until tests pass and owner approves.

## Follow-up — 2026-12-17
- **Important new finding (high-priority privacy issue):** `src/services/kycSubmissionService.ts` logged the complete customer KYC payload and response to the browser console. Removed in commit `4dc1680d2b25`. This is a confirmed unnecessary exposure in browser diagnostics; no claim of external compromise.
- **Firestore error information:** `src/lib/firebase.ts` serialized email, provider information, error metadata and Firestore path to console/errors. Redacted in commit `9496ba07b847`.
- **Admin control caveat:** `src/components/AdminPanel.tsx` uses `isAdminMode` from Zustand client state, while `src/context/SiteContext.tsx` persists `nmo_site_config` in localStorage. It is not server authorization and must never secure privileged APIs; verify whether functionality is only local demo/config customization before replacing the UI or changing access.
- **Firestore booking writes:** `src/components/BookingModal.tsx` writes directly to Firestore `bookings`. The actual deployed Firestore rules, App Check configuration and allowed user roles require separate examination. **Do not assume it is secure** merely because Firebase SDK is used. No Firebase rules were changed.
- **Current blocker:** Latest security branch Vercel check indicates build-rate-limit, and no completed build for full set of fixes was available when reviewed. The previously READY preview at commit `8edc117a4636` does not contain the subsequent security changes.
- **Deployment status:** No production release of security branch; production baseline remains unchanged.
- **Remaining highest-priority checks:** examine Firestore `bookings` write policies, authorize admin operations server-side if any exist, review access to personal KYC records, run current-commit production-equivalent build and functional tests, and audit dependencies and historical secrets with approved credentials.

## Follow-up — Firestore booking authorization review (2026-12-17)
- Examined `firestore.rules` **in repository**, not the deployed Firebase project rules. Repository rules default-deny unmatched documents; `bookings` allow anonymous **create** with shape validation, admin-only list/update/delete and get for admins or owners with matching `userId`. The current public booking form does not populate `userId`; therefore non-admin account holders normally cannot read these bookings with the current form.
- Confirmed mismatch: booking UI attempted a second `setDoc` after Google Calendar synchronization, but `bookings` updates are admin-only; errors were silently swallowed. Removed retry to prevent hidden permission errors. Durable Calendar event association requires a server-side authorized workflow, not opening writes to arbitrary users.
- Changed `book_${Date.now()}` identifiers to `book_${crypto.randomUUID()}` to reduce booking-ID collision and guessing risk. Test in HTTPS browsers.
- Tightened **repository-only** `firestore.rules` candidate to allow only known booking fields, constrain optional notes to 2,000 characters, and check date and time string formats. **Not deployed**: Firebase project access, rules unit tests and production effective-rule comparison are prerequisites.
- **Public booking abuse risk remains:** Anonymous creates can be spammed under existing live rules; Firestore Web SDK security rules do not by themselves enforce per-client volume. Introduce and verify App Check / server-validated challenge and rate limit while preserving legitimate public bookings.
- **Test plan before Firebase rules rollout:** unauthenticated booking with valid payload allowed; read/list/update/delete denied; malformed/oversized and extra fields denied; authenticated non-admin cannot list or modify; administrative update works; Google Calendar sync behavior verified independently; booking form and timestamps checked.
- Other evidence: `src/components/BookingModal.tsx` directly writes to Firestore using `setDoc`, `src/lib/firebase.ts` initializes Firebase client SDK. The repository contains `DRAFT_firestore.rules`, `firestore.rules` and Firebase config, but no evidence here that the checked-in rules exactly match the currently deployed rules.
- Scope control: Security hardening remains on a feature branch, with no production release and no actual Firebase rules modification.

## Phase 4 — App Check & dependency test automation (2026-12-17)
- Added opt-in Firebase Web App Check initialization in `src/lib/firebase.ts` using the reCAPTCHA Enterprise provider. This only activates when the public Vite variable `VITE_FIREBASE_APPCHECK_SITE_KEY` is configured. **No site key has been added, and no Firebase enforcement has been switched on.**
- Firebase App Check attestation is complementary to Firebase Authentication and Firestore rules. It makes abuse harder but does **not** eliminate automated abuse or provide a quota limit. The key's public nature is intentional; no secret/Google API key is to be used with `VITE_`.
- Activation checklist: create a reCAPTCHA Enterprise website key restricted to official domains; register the Firebase Web App and the site key in Firebase App Check; set the public site key for preview only; verify real Firestore booking writes and metrics for regular/anonymous users, desktop/mobile and browsers; configure for production and deploy; observe request metrics; **only then**, with explicit approval, enforce App Check for Cloud Firestore. Do not switch to enforcement before confirming all legitimate app integrations use App Check.
- Added `tests/public-security.test.ts`: POST/JSON, Origin and Fetch Metadata, payload-size and per-instance rate-limit regression tests. Tests are committed but results are not yet independently verified in CI at this checkpoint.
- Added `npm run test:security` and `npm run audit:production` plus `.github/workflows/security-checks.yml`, a least-privilege dependency audit/typecheck/unit-test/build workflow. It uses no production tokens. Pending actual workflow execution and results; a successful Vercel build alone is not an npm audit or security test.
- Remaining: check full resolved `package-lock.json` advisories and classify impact, run history-wide secret scan in a trusted CI/container, and validate effective Firebase rules and App Check metrics against the correct Firebase project. Do not infer these from repository files alone.

## Phase 5 — dependency audit and CI verification (2026-12-17)
- GitHub Actions run **49933047534** executed `npm ci`, `npm run lint`, `npm run test:security`, and `npm run build`: all four completed successfully with the synchronization of the existing `jszip` dependency into the committed lockfile (commit `642813e5b11f`). The workflow failed at the production dependency vulnerability gate.
- Baseline `npm audit --omit=dev --audit-level=high` reported **19 findings (3 critical, 11 high, 3 moderate, 2 low)**. This is a dependency advisory result, not proof of exploitability or compromise.
- A **non-forced, lockfile-only** `npm audit fix` was tested in CI run **49933232137**, without writing to production or the committed package-lock. TypeScript, public API security unit tests, build and install passed. The temporary candidate resolved many advisories; a follow-up audit reported **6 remaining findings (4 high, 2 moderate)**, primarily in the Firebase/@grpc dependency chain and Express/qs chain.
- The candidate affects approximately **116 resolved dependency entries**, including Firebase **12.13.0 → 12.19.0**, Vite **6.4.2 → 6.4.6**, and several transitive dependencies, while leaving declared top-level package.json ranges unchanged. Treat this as a dependency upgrade requiring preview regression testing; do not merge the candidate blindly. It remains a CI artifact, not the checked-in production dependency set.
- Fixing the remaining Firebase advisory is proposed by npm audit via `firebase@13.5.1`, a major upgrade. **Do not use `npm audit fix --force` or deploy this change without separate compatibility testing and owner approval.**
- The existing lockfile/package.json sync issue was corrected in `642813e5b11f`; the first CI run's `npm ci` error was a real CI blocker.
- An unrelated, unreachable AboutPage UI branch referenced an undefined `linkCard.act` property. Removed on the security branch in `37763dd1e8d4` to restore TypeScript validation without changing visible route cards.
- The latest workflow still flags unresolved advisories and is **not a security-green release gate**. GitHub Actions is configured to fail on remaining high/critical findings. No production changes made.

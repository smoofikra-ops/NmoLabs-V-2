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

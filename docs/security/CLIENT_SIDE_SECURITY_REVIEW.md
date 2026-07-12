# MedFlow AI CRM - Client-Side Security Review

## Applied rules

- Demo credential validation is server-side at `/api/demo-login`.
- Browser receives only a sanitized demo session: employee ID, role, department, name, profile photo, status, and dashboard path.
- Browser storage uses `sessionStorage`, not persistent local storage.
- The CRM console is locked to the logged-in role. Users cannot switch roles inside the console.
- Production browser source maps are disabled.
- The Next.js powered-by header is disabled.
- Console statements are removed from application source. Production builds also remove accidental console calls except `console.error`.

## Browser exposure review

- No database connection details are used in the browser.
- No SQL, Prisma schema, or ORM implementation is imported by client components.
- No API keys or environment variables are referenced by client components.
- No full user object containing credentials is stored in browser storage.
- No stack traces or file paths are intentionally displayed to users.
- Synthea import outputs are generated under `data/generated` and are not used for browser credential/session logic.

## Remaining demo-only note

This remains a self-contained college demo. It uses local generated data and demo sign-in behavior. Before production, replace the demo login route with real authentication, server-side authorization, secure session cookies, rate limiting, and server-side audit logging.

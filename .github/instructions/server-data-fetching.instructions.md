---
name: "Server data fetching"
description: "Use when reading or mutating application data in app/**, data/**, or db/**. Enforces Server Component data fetching through /data helper functions backed by Drizzle ORM."
applyTo: "app/**", "data/**", "db/**"
---

# Server Data Fetching Guidelines

- Fetch application data only from Server Components.
- Do not fetch application data in Client Components, browser code, Route Handlers used as UI data APIs, or custom hooks.
- Put reusable database query helpers in the `/data` directory.
- Call `/data` helper functions from async Server Components.
- Implement Drizzle ORM queries and raw SQL only inside `/data` helper functions or dedicated database modules.
- Never import `db`, call Drizzle APIs, or execute raw SQL directly in a Server Component.
- Keep helper functions focused and typed by the data operation they perform.
- Use the project's exported `db` instance and Drizzle schema in `/data` helpers; do not create application-owned sessions or alternate database access paths.
- Pass only the parameters needed by a helper. Validate inputs at the helper or mutation boundary when required.
- Avoid duplicating queries across Server Components; extract shared database reads into `/data` helper functions.
- Keep writes protected and handled explicitly in Server Actions or Server Functions at the start of every mutation. Do not move writes into rendering-only code or Client Components.

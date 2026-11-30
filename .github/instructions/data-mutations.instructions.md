---
name: "Server data mutations"
description: "Use when implementing or reviewing application data mutations. Requires typed, Zod-validated Server Actions and Drizzle access through /data helpers."
applyTo: "{app,data,db}/**"
---

# Server Data Mutation Guidelines

- Perform application data mutations only through Server Actions. Do not write data from Client Components, Server Components, Route Handlers, or other application code paths.
- Invoke Server Actions from Client Components for user-triggered mutations. Client Components must not import or call database helpers directly.
- Give every Server Action explicit, strict TypeScript argument types. Do not use `FormData` as a Server Action argument; define the expected input shape explicitly.
- Validate all data received by a Server Action with a Zod schema before using it. Treat client-provided values as untrusted, even when the calling form or component is typed.
- Keep Server Actions focused on input validation, authorization, orchestration, and returning a typed result. Delegate database reads and writes to helper functions in `/data`.
- Implement database operations through Drizzle ORM queries inside `/data` helper functions. Server Actions must not import or interact with Drizzle, access the `db` instance, or execute raw SQL.
- Keep `/data` helpers focused and typed to the operation they perform. They own Drizzle query construction and database interaction; they should not expose raw query execution to callers.
- Apply authentication and authorization at the start of every Server Action before performing a mutation, using the app's established Clerk patterns.
- Revalidate or redirect through supported Next.js APIs after successful mutations when needed; do not make a database helper responsible for UI navigation or cache invalidation.

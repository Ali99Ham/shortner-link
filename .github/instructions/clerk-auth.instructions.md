---
name: "Clerk authentication"
description: "Use when implementing, reviewing, securing, or debugging authentication or authorization in this app. Enforces Clerk for every auth flow and requires the clerk-nextjs-patterns skill for Clerk-related Next.js code."
applyTo: "**"
---

# Clerk Authentication Guidelines

- Clerk is the only authentication and identity provider for this app. Do not implement or introduce another auth system, including custom credentials, session cookies, JWT issuance, OAuth handlers, NextAuth/Auth.js, or password storage.
- Whenever Clerk-related code is generated or modified, consult and follow the `clerk-nextjs-patterns` skill before making changes.
- Use Clerk's current Next.js APIs for sign-in, sign-up, session management, route protection, authorization, and user data.
- Keep Clerk environment configuration limited to Clerk's supported publishable key and secret key variables.
- Keep `proxy.ts` middleware delegation to `clerkMiddleware()` bare. Protect individual pages, Route Handlers, and Server Functions with `await auth.protect()` or the appropriate Clerk APIs instead of maintaining custom route matchers.
- Do not infer authentication from cookies, headers, database records, or the presence of application-owned sessions. Use Clerk server APIs in Server Components and Server Actions, and Clerk hooks or components in Client Components.
- Never await or use `auth()` synchronously. In Server Components, use `await auth()` inside an async component and wrap runtime-dependent auth UI in `<Suspense>` when required by Cache Components.
- Protect Server Actions at the start of every mutation. For API routes, return 401 for missing authentication and 403 for authenticated users lacking permission.
- Prefer permission- or feature-based authorization over role checks when implementing organization or plan gating.
- Do not duplicate Clerk user fields or identities in application-owned tables unless an explicit domain relationship is required. Store Clerk `userId` only as the external identity reference.
- Never log tokens, secret keys, session data, or other sensitive Clerk credentials.
- Before using a Clerk component or API that is not already established in the project, verify the installed `@clerk/nextjs` SDK version and use the `clerk-nextjs-patterns` skill's current patterns for that version.

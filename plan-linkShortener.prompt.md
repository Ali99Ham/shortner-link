## Plan: Basic Link Shortener Schema

Replace the sample user table with a compact PostgreSQL schema for authenticated short links. Links will belong to Clerk users, support generated or custom aliases, optionally expire, and track aggregate click counts.

**Steps**

1. In `db/schema.ts`, replace `usersTable` with `linksTable`, using the existing identity-integer primary key convention. Include a Clerk `userId` (without a local users table or foreign key), a required globally unique `slug`, required `destinationUrl`, defaulted `createdAt`, nullable `expiresAt`, and `clickCount` defaulting to zero.
2. Add an index on `(userId, createdAt)` for listing a user’s links. Generated codes and custom aliases will share the `slug` column; collision handling belongs in application logic.
3. Correct the schema path in `drizzle.config.ts`, which currently points to `./src/db/schema.ts` instead of `./db/schema.ts`.
4. Verify with TypeScript compilation and Drizzle Kit schema generation; inspect the generated migration for the expected table, uniqueness, defaults, and indexes.

**Decisions**

- Replace the existing `usersTable`, confirmed as starter scaffolding. Clerk remains the identity source.
- Use aggregate click counts, not per-visit event records.
- Include custom aliases and optional expiry.
- Exclude anonymous links, detailed analytics, QR codes, custom domains, and application routes/actions.

**Verification**

- Run `npx tsc --noEmit`.
- Run `npx drizzle-kit generate` and confirm Drizzle Kit resolves the schema and emits the intended PostgreSQL DDL.

The plan is ready for review before implementation.

import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

export const linksTable = pgTable(
  "links",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: text("user_id").notNull(),
    slug: varchar({ length: 255 }).notNull(),
    destinationUrl: text("destination_url").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    clickCount: integer("click_count").notNull().default(0),
  },
  (table) => [
    uniqueIndex("links_slug_unique").on(table.slug),
    index("links_user_id_created_at_idx").on(table.userId, table.createdAt),
  ],
);

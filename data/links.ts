import "server-only";

import { and, desc, eq, ne } from "drizzle-orm";
import { getDb } from "@/db";
import { linksTable } from "@/db/schema";

export async function listLinksForUser(userId: string) {
  return getDb()
    .select({
      id: linksTable.id,
      slug: linksTable.slug,
      destinationUrl: linksTable.destinationUrl,
      createdAt: linksTable.createdAt,
    })
    .from(linksTable)
    .where(eq(linksTable.userId, userId))
    .orderBy(desc(linksTable.createdAt));
}

export async function getLinkBySlug(slug: string) {
  const [link] = await getDb()
    .select({
      slug: linksTable.slug,
      destinationUrl: linksTable.destinationUrl,
      expiresAt: linksTable.expiresAt,
    })
    .from(linksTable)
    .where(eq(linksTable.slug, slug))
    .limit(1);

  return link ?? null;
}

export async function linkSlugExists(slug: string, exceptId?: number) {
  const conditions = [eq(linksTable.slug, slug)];

  if (exceptId !== undefined) {
    conditions.push(ne(linksTable.id, exceptId));
  }

  const [link] = await getDb()
    .select({ id: linksTable.id })
    .from(linksTable)
    .where(and(...conditions))
    .limit(1);

  return Boolean(link);
}

export async function createLinkForUser({
  userId,
  slug,
  destinationUrl,
}: {
  userId: string;
  slug: string;
  destinationUrl: string;
}) {
  await getDb()
    .insert(linksTable)
    .values({ userId, slug, destinationUrl });
}

export async function updateLinkForUser({
  id,
  userId,
  slug,
  destinationUrl,
}: {
  id: number;
  userId: string;
  slug: string;
  destinationUrl: string;
}) {
  const [updatedLink] = await getDb()
    .update(linksTable)
    .set({ slug, destinationUrl })
    .where(and(eq(linksTable.id, id), eq(linksTable.userId, userId)))
    .returning({ id: linksTable.id });

  return Boolean(updatedLink);
}

export async function deleteLinkForUser({
  id,
  userId,
}: {
  id: number;
  userId: string;
}) {
  const [deletedLink] = await getDb()
    .delete(linksTable)
    .where(and(eq(linksTable.id, id), eq(linksTable.userId, userId)))
    .returning({ id: linksTable.id });

  return Boolean(deletedLink);
}

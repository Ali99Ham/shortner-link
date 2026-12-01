import { and, eq, gt, isNull, or } from "drizzle-orm";
import { db } from "@/db";
import { linksTable } from "@/db/schema";

export async function getActiveLinkBySlug(slug: string) {
  const [link] = await db
    .select({
      destinationUrl: linksTable.destinationUrl,
    })
    .from(linksTable)
    .where(
      and(
        eq(linksTable.slug, slug),
        or(
          isNull(linksTable.expiresAt),
          gt(linksTable.expiresAt, new Date()),
        ),
      ),
    )
    .limit(1);

  return link ?? null;
}

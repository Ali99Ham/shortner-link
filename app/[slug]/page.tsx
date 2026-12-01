import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getLinkBySlug } from "@/data/links";

export default function ShortLinkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p role="status">Opening your link…</p>}>
      <ResolveShortLink params={params} />
    </Suspense>
  );
}

async function ResolveShortLink({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<never> {
  const { slug } = await params;
  const link = await getLinkBySlug(slug);

  if (!link || (link.expiresAt && link.expiresAt <= new Date())) {
    notFound();
  }

  redirect(link.destinationUrl);
}

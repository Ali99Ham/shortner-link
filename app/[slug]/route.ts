import { getActiveLinkBySlug } from "@/data/links";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const link = await getActiveLinkBySlug(slug);

  if (!link) {
    return new Response("Link not found", { status: 404 });
  }

  let destination: URL;
  try {
    destination = new URL(link.destinationUrl);
  } catch {
    return new Response("Invalid link destination", { status: 500 });
  }

  if (destination.protocol !== "http:" && destination.protocol !== "https:") {
    return new Response("Invalid link destination", { status: 500 });
  }

  return Response.redirect(destination, 307);
}

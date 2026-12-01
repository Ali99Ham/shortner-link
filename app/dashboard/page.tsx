import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import { listLinksForUser } from "@/data/links";
import { LinksDashboard } from "./links-dashboard";

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-10 lg:px-12">
          <p role="status" className="text-sm text-muted-foreground">
            Loading your links…
          </p>
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  const { userId } = await auth.protect();

  if (!userId) {
    return null;
  }

  const links = await listLinksForUser(userId);

  return <LinksDashboard links={links} />;
}

"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Link2,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { LinkDialog } from "./link-dialog";
import { LinkRowActions } from "./link-row-actions";

type DashboardLink = {
  id: number;
  slug: string;
  destinationUrl: string;
  createdAt: Date;
};

export function LinksDashboard({ links }: { links: DashboardLink[] }) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 sm:px-10 sm:py-14 lg:px-12">
      <div className="flex flex-col gap-8">
        <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <span className="size-2 rounded-full bg-brand" />
              Your workspace
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
              Your links, in one place.
            </h1>
            <p className="mt-3 leading-7 text-muted-foreground">
              Create short links, update where they go, and keep everything
              organized.
            </p>
          </div>
          <LinkDialog
            triggerLabel="Create link"
            triggerIcon={<Plus data-icon="inline-start" />}
          />
        </section>

        <section aria-labelledby="links-heading" className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2
                id="links-heading"
                className="text-xl font-semibold tracking-tight"
              >
                All links
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {links.length === 1
                  ? "1 link in your workspace"
                  : `${links.length} links in your workspace`}
              </p>
            </div>
          </div>

          {links.length === 0 ? (
            <Empty className="min-h-72 border bg-card">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Link2 aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>Your first short link starts here</EmptyTitle>
                <EmptyDescription>
                  Add a destination URL and choose a memorable short name, or
                  let us generate one for you.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <LinkDialog
                  triggerLabel="Create your first link"
                  triggerIcon={<Plus data-icon="inline-start" />}
                />
              </EmptyContent>
            </Empty>
          ) : (
            <div className="grid gap-3">
              {links.map((link) => (
                <LinkCard key={link.id} link={link} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function LinkCard({ link }: { link: DashboardLink }) {
  const [copyMessage, setCopyMessage] = useState("");

  async function copyShortLink() {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/${link.slug}`
      );
      setCopyMessage("Short link copied.");
    } catch {
      setCopyMessage("Could not copy. You can select the short link manually.");
    }
  }

  return (
    <Card>
      <CardHeader className="gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <CardTitle>
            <a
              className="inline-flex max-w-full items-center gap-1.5 truncate text-primary hover:underline"
              href={`/${link.slug}`}
            >
              /{link.slug}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
            </a>
          </CardTitle>
          <CardDescription className="mt-2 truncate">
            {link.destinationUrl}
          </CardDescription>
        </div>
        <CardAction className="flex gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={`Copy short link ${link.slug}`}
            onClick={copyShortLink}
          >
            {copyMessage === "Short link copied." ? (
              <Check aria-hidden="true" />
            ) : (
              <Copy aria-hidden="true" />
            )}
          </Button>
          <LinkRowActions link={link} />
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
        <span>
          Created{" "}
          {new Intl.DateTimeFormat("en", {
            dateStyle: "medium",
            timeZone: "UTC",
          }).format(link.createdAt)}
        </span>
        <span aria-live="polite">{copyMessage}</span>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <p className="min-w-0 truncate text-xs text-muted-foreground">
          Destination
        </p>
        <a
          className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-foreground hover:underline"
          href={link.destinationUrl}
          target="_blank"
          rel="noreferrer"
        >
          Visit
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </a>
      </CardFooter>
    </Card>
  );
}

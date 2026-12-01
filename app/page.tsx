import {
  ArrowRight,
  BarChart3,
  Check,
  Link2,
  MousePointerClick,
  Sparkles,
  Zap,
} from "lucide-react";
import { Show, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Suspense } from "react";

const features = [
  {
    icon: Zap,
    title: "Shorten in seconds",
    description:
      "Turn a long, messy URL into a clean link that is ready to share anywhere.",
  },
  {
    icon: Sparkles,
    title: "Make it memorable",
    description:
      "Choose a custom ending that makes every link feel like it belongs to you.",
  },
  {
    icon: BarChart3,
    title: "See what gets clicks",
    description:
      "Get a clearer picture of how your links are performing, all in one place.",
  },
];

const steps = [
  {
    number: "01",
    title: "Drop in your URL",
    description: "Paste the long link you want to share.",
  },
  {
    number: "02",
    title: "Make it yours",
    description: "Add a short, recognizable name if you like.",
  },
  {
    number: "03",
    title: "Share it everywhere",
    description: "Copy your new link and send it out into the world.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-12 -z-10 size-120 rounded-full bg-brand/20 blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 sm:px-10 sm:pb-28 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-12 lg:pb-32 lg:pt-24">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-2 text-sm text-muted-foreground shadow-sm">
              <span className="size-2 rounded-full bg-brand" />
              A simpler way to share links
            </div>
            <h1 className="max-w-xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Long links.
              <br />
              <span className="text-muted-foreground">Short story.</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-muted-foreground sm:text-xl">
              Make your links shorter, cleaner, and easier to remember. Then
              share them with a little more confidence.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Suspense fallback={null}>
                <Show when="signed-out">
                  <SignUpButton mode="modal">
                    <Button size="lg" className="h-12 px-5 text-base">
                      Create your first link
                      <ArrowRight data-icon="inline-end" />
                    </Button>
                  </SignUpButton>
                </Show>
              </Suspense>
              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                See how it works
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-foreground" />
                No setup required
              </span>
              <span className="inline-flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-foreground" />
                Free to get started
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div
              aria-hidden="true"
              className="absolute -left-6 top-14 size-24 rounded-full bg-brand/35 blur-2xl sm:-left-10"
            />
            <div className="relative rounded-[1.75rem] border border-border/80 bg-card p-3 shadow-[0_30px_90px_-40px_rgba(20,25,15,0.35)] sm:p-5">
              <div className="rounded-[1.25rem] border border-border bg-background p-5 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold">Your links</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      A little preview of what&apos;s possible
                    </p>
                  </div>
                  <div className="flex size-10 items-center justify-center rounded-xl bg-brand/35">
                    <Link2 aria-hidden="true" className="size-5" />
                  </div>
                </div>

                <div className="mt-7 rounded-2xl border border-border bg-card p-4 sm:p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    Your original link
                  </p>
                  <p className="mt-2 truncate text-sm text-muted-foreground">
                    your-website.com/blog/the-big-launch-and-everything-else
                  </p>
                  <div className="my-4 flex items-center gap-2 text-muted-foreground">
                    <span className="h-px flex-1 bg-border" />
                    <ArrowRight aria-hidden="true" className="size-4" />
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  <div className="flex flex-col gap-3 rounded-xl bg-brand/20 p-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                        Your short link
                      </p>
                      <p className="mt-1 truncate font-semibold tracking-tight">
                        snip.link/big-launch
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground sm:self-auto">
                      <Check aria-hidden="true" className="size-3.5" />
                      Ready to share
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MousePointerClick
                        aria-hidden="true"
                        className="size-4"
                      />
                      <span className="text-xs">Link activity</span>
                    </div>
                    <p className="mt-3 text-lg font-semibold tracking-tight">
                      All in one place
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Sparkles aria-hidden="true" className="size-4" />
                      <span className="text-xs">Your own style</span>
                    </div>
                    <p className="mt-3 text-lg font-semibold tracking-tight">
                      Easy to remember
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:flex lg:-left-8">
              <div className="flex size-9 items-center justify-center rounded-full bg-brand/35">
                <Check aria-hidden="true" className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">Nice and tidy</p>
                <p className="text-xs text-muted-foreground">
                  One less long link
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="border-y border-border bg-card/60 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Small links, big difference
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Everything you need to share smarter.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Keep your links neat, make them your own, and get a better sense
              of how they&apos;re doing.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-border bg-background p-6 sm:p-7"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-brand/30">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <p className="mt-7 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  0{index + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Three easy steps
          </p>
          <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            From too long to just right.
          </h2>
          <p className="mt-4 max-w-md leading-7 text-muted-foreground">
            No complicated workflow. Just add your link, give it a name, and
            you&apos;re ready to go.
          </p>
          <Suspense fallback={null}>
            <Show when="signed-out">
              <SignUpButton mode="modal">
                <Button size="lg" className="mt-8">
                  Give it a try
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </SignUpButton>
            </Show>
          </Suspense>
        </div>

        <div className="divide-y divide-border rounded-2xl border border-border bg-card">
          {steps.map((step) => (
            <article
              key={step.number}
              className="grid gap-3 p-5 sm:grid-cols-[4rem_1fr] sm:gap-5 sm:p-7"
            >
              <span className="text-sm font-semibold text-muted-foreground">
                {step.number}
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-10 sm:pb-24 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[1.75rem] bg-primary px-7 py-10 text-primary-foreground sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm text-primary-foreground/70">
              <Sparkles aria-hidden="true" className="size-4" />
              Ready when you are
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Make your first link a good one.
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-primary-foreground/70">
              Get started in a few clicks and make your next share a little
              simpler.
            </p>
          </div>
          <Suspense fallback={null}>
            <Show when="signed-out">
              <SignUpButton mode="modal">
                <Button
                  size="lg"
                  variant="secondary"
                  className="h-12 shrink-0 px-5 text-base"
                >
                  Get started for free
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </SignUpButton>
            </Show>
          </Suspense>
        </div>
      </section>
    </main>
  );
}

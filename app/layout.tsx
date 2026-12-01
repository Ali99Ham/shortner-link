import type { Metadata } from "next";
import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import Link from "next/link";
import { Link2 } from "lucide-react";
import { Roboto } from "next/font/google";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "snip. — Long links. Short story.",
  description:
    "Make your links shorter, cleaner, and easier to remember with snip.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <header className="sticky top-0 z-20 border-b border-border/70 bg-background/90 backdrop-blur-md">
            <nav
              aria-label="Main navigation"
              className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 sm:px-10 lg:px-12"
            >
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Link2 aria-hidden="true" className="size-4" />
                </span>
                <span className="text-xl font-semibold tracking-[-0.05em]">
                  snip<span className="text-muted-foreground">.</span>
                </span>
              </Link>

              <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
                <Link
                  className="transition-colors hover:text-foreground"
                  href="#features"
                >
                  Features
                </Link>
                <Link
                  className="transition-colors hover:text-foreground"
                  href="#how-it-works"
                >
                  How it works
                </Link>
              </div>

              <Suspense
                fallback={
                  <div
                    aria-hidden="true"
                    className="h-9 w-24 animate-pulse rounded-lg bg-muted"
                  />
                }
              >
                <div className="flex items-center gap-2">
                  <Show when="signed-out">
                    <SignInButton mode="modal">
                      <Button variant="ghost" size="sm">
                        Sign in
                      </Button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <Button size="sm">Get started</Button>
                    </SignUpButton>
                  </Show>
                  <Show when="signed-in">
                    <Link
                      className="rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-foreground"
                      href="/dashboard"
                    >
                      Dashboard
                    </Link>
                    <UserButton />
                  </Show>
                </div>
              </Suspense>
            </nav>
          </header>
          {children}
          <footer className="border-t border-border">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
              <Link
                href="/"
                className="font-semibold tracking-tight text-foreground"
              >
                snip.
              </Link>
              <p>Short links for the things worth sharing.</p>
              <p>© snip. All rights reserved.</p>
            </div>
          </footer>
        </ClerkProvider>
      </body>
    </html>
  );
}

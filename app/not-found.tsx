import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on SkyRipple. Head back to the home page or open the control room.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="min-h-[100dvh] bg-page text-aubergine flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="font-mono text-sm text-gold">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">This flight never left the gate.</h1>
        <p className="mt-3 text-aubergine-soft">The page you asked for does not exist.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-lg border border-border px-5 text-sm font-medium hover:text-gold transition-colors">
            Back to home
          </Link>
          <Link href="/simulation" className="inline-flex min-h-11 items-center rounded-lg bg-gold px-5 text-sm font-medium text-page hover:opacity-90 transition-opacity">
            Open the control room
          </Link>
        </div>
      </div>
    </main>
  );
}

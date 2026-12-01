import Link from "next/link";
import { button } from "@/components/button";

export default function NotFound() {
  return (
    <section
      data-hero
      aria-labelledby="not-found-heading"
      className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-bg text-white"
    >
      <div aria-hidden="true" className="blueprint-grid fade-down absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -right-48 -top-56 -z-10 size-[40rem] rounded-full bg-aqua/15 blur-[140px]"
      />
      <div className="mx-auto w-full max-w-page px-6 pb-20 pt-[calc(var(--header-h)+3rem)] sm:px-8">
        <p className="brand-text inline-block text-small font-semibold">404</p>
        <h1 id="not-found-heading" className="mt-3 max-w-[16ch] text-display font-bold text-balance">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-6 max-w-[52ch] text-muted">
          The link may be old or mistyped.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className={button("brand")}>
            Go to the home page
          </Link>
          <Link href="/#projects" className={button("ghost")}>
            See my work
          </Link>
        </div>
      </div>
    </section>
  );
}

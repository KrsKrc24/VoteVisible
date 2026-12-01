import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
      <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
        Page not found
      </span>
      <h1 className="mt-2 text-3xl font-bold text-navy-900 sm:text-4xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
        The link may be mistyped, or the bill may not be in our collection.
        Search the bills explorer or start from the home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/bills" className="button-primary">
          Browse the bills
        </Link>
        <Link href="/" className="button-secondary">
          Go to the home page
        </Link>
      </div>
    </div>
  );
}

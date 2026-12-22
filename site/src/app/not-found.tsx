import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-6">
      <div className="max-w-md text-center">
        <p className="title-serif text-7xl text-terra italic">404</p>
        <h1 className="mt-4 text-4xl text-charcoal">This page doesn&apos;t exist</h1>
        <p className="mt-4 text-earth">The link may be out of date. The portfolio is on the home page.</p>
        <Link href="/" className="mt-8 inline-flex h-12 items-center rounded-[2px] bg-terra px-6 text-[1.1875rem] font-bold text-paper transition-colors hover:bg-earth">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}

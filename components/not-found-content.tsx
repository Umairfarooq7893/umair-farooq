import Link from "next/link";

export function NotFoundContent() {
  return (
    <main className="page-main">
      <div className="page-shell not-found-content">
        <p className="eyebrow mb-5 text-[#D8BE9D]">404 · Not found</p>
        <h1 className="page-title font-serif">This page isn’t here.</h1>
        <p className="page-description mt-5">The page may have moved, or it may not have been published yet.</p>
        <Link href="/" className="nav-contact mt-8 inline-flex">Return home <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}

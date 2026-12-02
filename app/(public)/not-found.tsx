import Link from "next/link";

export default function PublicNotFound() {
  return (
    <main className="page-main">
      <div className="page-shell not-found-content">
        <p className="eyebrow mb-5 text-[#80674F]">404 · Not found</p>
        <h1 className="page-title font-serif">Lost in thought.</h1>
        <p className="page-description mt-5">The page may have moved, or the content may not have been published yet.</p>
        <Link href="/" className="nav-contact mt-8 inline-flex">Return home <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}

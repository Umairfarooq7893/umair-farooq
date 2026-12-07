import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
};

export function EmptyState({ title, description, href, linkLabel }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <span aria-hidden="true" className="empty-state-mark" />
      <h2 className="font-serif text-2xl tracking-[-.04em]">{title}</h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-[#B8AD9E]">{description}</p>
      {href && linkLabel ? (
        <Link href={href} className="empty-state-link mt-6 inline-flex items-center justify-center gap-3">
          {linkLabel}<span aria-hidden="true">↗</span>
        </Link>
      ) : null}
    </div>
  );
}

const socials = [
  { name: "GitHub", mark: "gh" },
  { name: "LinkedIn", mark: "in" },
  { name: "X", mark: "𝕏" },
] as const;

export function SocialPlaceholders() {
  return (
    <div className="mt-8 flex items-center gap-3" aria-label="Social profiles to be added">
      {socials.map((social) => (
        <span
          key={social.name}
          role="img"
          aria-label={`${social.name} profile link to be added`}
          title={`${social.name} URL to be added`}
          className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-xs font-semibold text-[var(--muted)]"
        >
          {social.mark}
        </span>
      ))}
    </div>
  );
}

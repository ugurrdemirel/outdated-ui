/** Tiny bordered square avatar with an initials fallback — era-profiles were 24px and squared. */
export function Avatar({
  src,
  name,
  size = "md",
  className,
}: {
  src?: string;
  /** Used for the initials fallback and the alt/title text. */
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <span
      className={[
        "oui-avatar",
        size !== "md" ? `oui-avatar--${size}` : undefined,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      title={name}
    >
      {src ? <img src={src} alt="" /> : <span aria-hidden="true">{initials}</span>}
      <span className="oui-sr-only">{name}</span>
    </span>
  );
}

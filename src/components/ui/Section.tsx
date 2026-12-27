import type { ReactNode } from "react";

/** Padding & lebar sesuai spec: 1360px, 96/48px desktop, 48/20px mobile. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-toss px-5 py-12 md:px-12 md:py-24 ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "center",
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  /** light = di atas kanvas/Soft Mist; dark = di atas Inca Gold. */
  tone?: "light" | "dark";
  align?: "center" | "left";
  id?: string;
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <header className={`max-w-2xl ${alignCls}`}>
      <p
        className={`font-display text-xs font-semibold uppercase tracking-[0.08em] ${
          tone === "light" ? "text-secondary" : "text-border-warm"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-2 text-3xl font-extrabold md:text-5xl ${
          tone === "dark" ? "!text-surface-light" : ""
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base ${
            tone === "dark" ? "text-surface-light" : "text-text-primary"
          }`}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}

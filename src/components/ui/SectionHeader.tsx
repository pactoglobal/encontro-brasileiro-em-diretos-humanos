import type { ReactNode } from "react";

interface SectionHeaderProps {
  /** id do H2 — referenciado pelo aria-labelledby da <section>. */
  id: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

/** Cabeçalho de seção no idioma visual do KV: rótulo + faixas + H2. */
export function SectionHeader({
  id,
  label,
  title,
  description,
  tone = "light",
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <header className={`${isCenter ? "text-center mx-auto" : ""} ${isDark ? "dhe-on-dark" : ""} max-w-3xl ${className}`}>
      <p className={`dhe-section-label ${isCenter ? "text-center" : ""}`}>{label}</p>
      <div className={`dhe-stripe-divider ${isCenter ? "mx-auto" : ""}`} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <h2
        id={id}
        className="text-3xl sm:text-4xl lg:text-5xl font-display font-black leading-[1.05] mb-4"
        style={{ color: isDark ? "#FFFFFF" : "#0C2540" }}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-base sm:text-lg leading-relaxed ${isDark ? "text-white/85" : "text-dhe-text-muted"}`}>
          {description}
        </p>
      )}
    </header>
  );
}

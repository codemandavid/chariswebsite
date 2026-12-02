import type { ReactNode } from "react";
import { Steps } from "./Steps";

/** Two-line display heading; the second line gets the fire accent (CCI-style). */
export function DisplayHeading({
  first,
  accent,
  as: Tag = "h2",
  className = "",
  size = "lg",
}: {
  first: string;
  accent?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  size?: "xl" | "lg" | "md";
}) {
  const sizes = {
    xl: "text-[clamp(3.2rem,11vw,8.5rem)]",
    lg: "text-[clamp(2.4rem,6vw,4.6rem)]",
    md: "text-[clamp(2rem,4vw,3rem)]",
  };
  return (
    <Tag className={`display ${sizes[size]} ${className}`}>
      <span className="block">{first}</span>
      {accent ? <span className="accent block pb-[0.06em]">{accent}</span> : null}
    </Tag>
  );
}

/** Split "Our four anchors" → ["Our four", "anchors"] for a two-tone heading. */
export function splitHeading(text: string): [string, string] {
  const words = text.trim().split(/\s+/);
  if (words.length < 2) return [text, ""];
  const cut = Math.max(1, Math.ceil(words.length / 2) - (words.length > 3 ? 0 : 0));
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <span className={`eyebrow ${tone === "light" ? "border-white/25 bg-white/5 text-white/85" : "border-flame/25 bg-flame/5 text-flame"}`}>
      <span className={`size-1.5 rounded-full ${tone === "light" ? "bg-amber" : "bg-flame"}`} aria-hidden />
      {children}
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="fire-bg grain relative isolate overflow-hidden pt-36 pb-20 text-white sm:pt-44 sm:pb-28">
      <div className="container-x relative z-10 text-center">
        <div className="animate-fade-up">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
        </div>
        <DisplayHeading as="h1" first={title} accent={accent} size="xl" className="mt-6 animate-fade-up [animation-delay:80ms]" />
        {intro ? (
          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-white/80 [animation-delay:160ms]">{intro}</p>
        ) : null}
        {children ? <div className="mt-8 animate-fade-up [animation-delay:240ms]">{children}</div> : null}
      </div>
      <Steps className="absolute right-0 bottom-6 z-10 w-40 text-white/15 sm:w-56" />
    </section>
  );
}

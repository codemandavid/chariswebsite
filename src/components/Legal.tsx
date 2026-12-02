import type { ReactNode } from "react";
import { PageHero } from "./ui";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Charis Haus Berlin" title={title} />
      <section className="py-16 sm:py-24">
        <div className="container-x max-w-3xl space-y-5 text-lg leading-relaxed text-night/85 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-night [&_a]:underline [&_mark]:bg-amber/25 [&_mark]:px-1">
          {children}
        </div>
      </section>
    </>
  );
}

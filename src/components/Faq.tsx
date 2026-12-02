import type { FAQ } from "@/lib/content/types";

export function Faq({ items, locale }: { items: FAQ[]; locale: "en" | "de" }) {
  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((f, i) => (
        <details key={i} className="group py-6">
          <summary className="flex cursor-pointer items-center gap-5 text-left sm:gap-8">
            <span className="display w-14 shrink-0 text-4xl text-white/30 transition-colors group-open:text-amber sm:text-5xl">
              {String(i + 1).padStart(2, "0")}.
            </span>
            <span className="flex-1 text-lg font-medium text-white sm:text-xl">{f.q[locale]}</span>
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20 text-white transition-transform group-open:rotate-45">
              <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.6"><path d="M6 0v12M0 6h12" /></svg>
            </span>
          </summary>
          <p className="mt-4 max-w-3xl pl-[4.75rem] leading-relaxed text-white/70 sm:pl-[5.5rem]">{f.a[locale]}</p>
        </details>
      ))}
    </div>
  );
}

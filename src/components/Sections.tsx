import { useState } from "react";
import { ArrowUpRight, ChevronDown, Quote, Paintbrush, Home, Layers, Droplets, Hammer, Building2, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = { Paintbrush, Home, Layers, Droplets, Hammer, Building2 };
import { FAQS, IMG, REVIEWS, SERVICES, STEPS } from "../data";

export function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-12 max-w-xl">
      <span className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{eyebrow}</span>
      <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-muted">{sub}</p>}
    </div>
  );
}

export function Services({ onPick }: { onPick: (service: string) => void }) {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="What we do" title="Every surface, one trusted crew" sub="Pick a service to jump straight to the quote form with it pre-selected." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <a
                key={s.id}
                href="#contact"
                onClick={() => onPick(s.title)}
                className="group relative flex flex-col rounded-3xl border border-line bg-surface p-7 transition hover:-translate-y-1 hover:shadow-soft"
              >
                {s.tag && (
                  <span className="absolute right-5 top-5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">{s.tag}</span>
                )}
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-soft text-primary transition group-hover:bg-primary group-hover:text-on-primary">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Get a quote <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="bg-soft/60 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHead eyebrow="How it works" title="From first call to final coat in 5 steps" />
          <div className="grid grid-cols-2 gap-4">
            <img src={IMG.prep} alt="Painters taping a wall before painting" className="aspect-[4/5] w-full rounded-3xl object-cover" loading="lazy" />
            <img src={IMG.finish} alt="Painter finishing a wall with a brush" className="mt-8 aspect-[4/5] w-full rounded-3xl object-cover" loading="lazy" />
          </div>
        </div>
        <ol className="space-y-4 lg:pt-24">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-5 rounded-3xl border border-line bg-surface p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary font-display text-lg font-bold text-on-primary">{i + 1}</span>
              <div>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="Happy homeowners" title="Don't take our word for it" />
        <div className="grid gap-5 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-3xl border border-line bg-surface p-7">
              <Quote className="text-accent" size={30} />
              <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed">{r.text}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-soft font-bold text-primary">{r.name[0]}</span>
                <span className="text-sm">
                  <b className="block">{r.name}</b>
                  <span className="text-muted">{r.where}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ onOpenTerms }: { onOpenTerms: () => void }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-soft/60 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHead eyebrow="FAQ" title="Quick answers" sub="Still unsure? Send us a message and we'll reply the same day." />
          <button onClick={onOpenTerms} className="-mt-6 text-sm font-semibold text-primary underline underline-offset-4">
            Read our Terms & Conditions
          </button>
        </div>
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <button
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                {f.q}
                <ChevronDown size={20} className={`shrink-0 text-primary transition ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, ShieldCheck, Clock, BadgeCheck } from "lucide-react";
import { IMG, STATS } from "../data";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-8 md:pb-24 md:pt-14">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-soft blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div className="fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" /> Booking this week · Free site visits
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
            Fresh walls. <span className="text-primary">Fixed price.</span> Zero stress.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted">
            Interior and exterior painting, textures and waterproofing by trained painters, with a written quote and a 2-year warranty.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-on-primary shadow-soft transition hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              Get my free quote <ArrowRight size={18} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-7 py-4 font-semibold transition hover:bg-soft"
            >
              Explore services
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-muted">
            <li className="flex items-center gap-2"><ShieldCheck size={18} className="text-primary" /> 2-year warranty</li>
            <li className="flex items-center gap-2"><Clock size={18} className="text-primary" /> Quote in 48 hrs</li>
            <li className="flex items-center gap-2"><BadgeCheck size={18} className="text-primary" /> Fully insured crew</li>
          </ul>
        </div>

        <div className="fade-up relative" style={{ animationDelay: ".15s" }}>
          <img
            src={IMG.hero}
            alt="Painter rolling a fresh coat of white paint on an interior wall"
            className="aspect-[5/5] w-full rounded-[2rem] object-cover shadow-soft sm:aspect-[4/4.2]"
          />
          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-soft sm:-left-6">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent font-display text-lg font-bold text-ink">4.9</div>
            <div className="text-sm leading-tight">
              <p className="font-semibold">★★★★★</p>
              <p className="text-muted">from 1,200+ homes</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl px-5">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-surface px-6 py-6 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-3xl font-bold text-primary">{s.value}</dd>
              <dd className="mt-1 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

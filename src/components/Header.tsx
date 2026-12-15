import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, Palette, PaintRoller, Check } from "lucide-react";
import { BUSINESS, NAV, THEMES } from "../data";

interface Props {
  theme: string;
  setTheme: (t: string) => void;
}

export default function Header({ theme, setTheme }: Props) {
  const [open, setOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const themeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) setThemeOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all ${
        scrolled ? "bg-bg/85 backdrop-blur-lg border-b border-line" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-on-primary">
            <PaintRoller size={18} />
          </span>
          BrightWalls
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.filter((n) => n.id !== "contact").map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active === n.id ? "bg-soft text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative" ref={themeRef}>
            <button
              onClick={() => setThemeOpen((v) => !v)}
              aria-label="Change colour theme"
              aria-expanded={themeOpen}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:bg-soft"
            >
              <Palette size={18} />
            </button>
            {themeOpen && (
              <div className="pop absolute right-0 top-12 w-56 rounded-2xl border border-line bg-surface p-3 shadow-soft">
                <p className="px-1 pb-2 text-xs font-semibold uppercase tracking-wider text-muted">Preview a colour</p>
                <div className="grid grid-cols-1 gap-1">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setTheme(t.id);
                        setThemeOpen(false);
                      }}
                      className="flex items-center gap-3 rounded-xl px-2 py-2 text-left text-sm font-medium hover:bg-soft"
                    >
                      <span className="h-5 w-5 rounded-full border border-black/10" style={{ background: t.color }} />
                      {t.label}
                      {theme === t.id && <Check size={16} className="ml-auto text-primary" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href={BUSINESS.phoneHref}
            className="hidden items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-semibold hover:bg-soft lg:flex"
          >
            <Phone size={15} /> {BUSINESS.phone}
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition hover:bg-primary-dark sm:block"
          >
            Free quote
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="pop border-b border-line bg-bg md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4" aria-label="Mobile">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-base font-medium ${
                  n.id === "contact" ? "bg-primary text-center text-on-primary" : active === n.id ? "bg-soft" : "hover:bg-soft"
                }`}
              >
                {n.label}
              </a>
            ))}
            <a href={BUSINESS.phoneHref} className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-line px-4 py-3 font-medium">
              <Phone size={16} /> Call {BUSINESS.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

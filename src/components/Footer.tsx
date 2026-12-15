import { PaintRoller, ArrowUp } from "lucide-react";
import { BUSINESS, NAV } from "../data";

export default function Footer({ onOpenTerms }: { onOpenTerms: () => void }) {
  return (
    <footer className="bg-footer pb-24 pt-14 text-white/70 md:pb-10">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2 font-display text-xl font-bold text-white">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-on-primary"><PaintRoller size={18} /></span>
              BrightWalls
            </a>
            <p className="mt-4 max-w-xs text-sm">Interior & exterior painting, texture and waterproofing with fixed quotes and a 2-year warranty.</p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Explore</h4>
            <ul className="space-y-2 text-sm">
              {NAV.map((n) => (
                <li key={n.id}><a href={`#${n.id}`} className="hover:text-white">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">Contact & legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href={BUSINESS.phoneHref} className="hover:text-white">{BUSINESS.phone}</a></li>
              <li><a href={`mailto:${BUSINESS.email}`} className="hover:text-white">{BUSINESS.email}</a></li>
              <li><button onClick={onOpenTerms} className="underline underline-offset-4 hover:text-white">Terms & Conditions</button></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs">
          <p>© {new Date().getFullYear()} BrightWalls Painting. All rights reserved.</p>
          <a href="#top" className="flex items-center gap-1 hover:text-white">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  );
}

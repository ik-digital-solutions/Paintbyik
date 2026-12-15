import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { TERMS } from "../data";

export default function TermsModal({ onClose, onAccept }: { onClose: () => void; onAccept?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-black/50 backdrop-blur-sm sm:place-items-center sm:p-6" onMouseDown={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="terms-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="pop flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-surface shadow-soft outline-none sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <h2 id="terms-title" className="text-2xl font-bold">Terms & Conditions</h2>
            <p className="text-sm text-muted">BrightWalls Painting · Last updated 2026</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line hover:bg-soft">
            <X size={18} />
          </button>
        </div>
        <div className="space-y-6 overflow-y-auto px-6 py-6">
          {TERMS.map((t) => (
            <section key={t.title}>
              <h3 className="font-sans text-base font-bold">{t.title}</h3>
              <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                {t.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <div className="flex flex-col-reverse gap-3 border-t border-line bg-bg px-6 py-4 sm:flex-row sm:justify-end">
          <button onClick={onClose} className="rounded-full border border-line px-6 py-3 text-sm font-semibold hover:bg-soft">
            Close
          </button>
          {onAccept && (
            <button onClick={onAccept} className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary hover:bg-primary-dark">
              I agree
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

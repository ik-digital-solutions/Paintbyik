import { FormEvent, useState } from "react";
import { CheckCircle2, Loader2, Mail, MessageCircle, Phone, Clock, Send, AlertCircle } from "lucide-react";
import { BUSINESS, SERVICE_OPTIONS } from "../data";
import { submitEnquiry } from "../lib/submitForm";

interface Props {
  service: string;
  setService: (s: string) => void;
  onOpenTerms: () => void;
}

const field =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-[15px] outline-none transition placeholder:text-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15";

export default function Contact({ service, setService, onOpenTerms }: Props) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [agree, setAgree] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErr("");
    if (!service) return setErr("Please choose a service.");
    if (!agree) return setErr("Please accept the Terms & Conditions to continue.");
    setStatus("sending");
    try {
      await submitEnquiry({ ...form, service });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setForm({ name: "", phone: "", email: "", message: "" });
    setService("");
    setAgree(false);
    setStatus("idle");
  }

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid overflow-hidden rounded-[2rem] border border-line bg-surface shadow-soft lg:grid-cols-[0.85fr_1.15fr]">
          <div className="bg-footer p-8 text-white sm:p-10">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">Free quote</span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Let's colour your home</h2>
            <p className="mt-3 text-white/70">Tell us a little about your project. We'll call you back with a fixed quote within 48 hours.</p>
            <ul className="mt-8 space-y-5 text-sm">
              <li className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10"><Phone size={18} /></span>
                <a href={BUSINESS.phoneHref} className="font-semibold hover:underline">{BUSINESS.phone}</a></li>
              <li className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10"><MessageCircle size={18} /></span>
                <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" className="font-semibold hover:underline">Chat on WhatsApp</a></li>
              <li className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10"><Mail size={18} /></span>
                <a href={`mailto:${BUSINESS.email}`} className="font-semibold hover:underline">{BUSINESS.email}</a></li>
              <li className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10"><Clock size={18} /></span>
                <span className="font-semibold">{BUSINESS.hours}</span></li>
            </ul>
          </div>

          <div className="p-8 sm:p-10">
            {status === "done" ? (
              <div className="pop flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 size={56} className="text-primary" />
                <h3 className="mt-4 text-2xl font-bold">Thank you, {form.name.split(" ")[0] || "friend"}!</h3>
                <p className="mt-2 max-w-sm text-muted">Your enquiry has been sent instantly. We'll contact you on {form.phone} very soon.</p>
                <button onClick={reset} className="mt-6 rounded-full border border-line px-6 py-3 text-sm font-semibold hover:bg-soft">
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
                <label className="block text-sm font-semibold">
                  Full name
                  <input required className={`${field} mt-1.5 font-normal`} placeholder="Jane Doe" value={form.name} onChange={set("name")} autoComplete="name" />
                </label>
                <label className="block text-sm font-semibold">
                  Phone
                  <input required type="tel" inputMode="tel" pattern="[0-9+()\s\-]{7,}" title="Enter a valid phone number" className={`${field} mt-1.5 font-normal`} placeholder="+1 555 000 0000" value={form.phone} onChange={set("phone")} autoComplete="tel" />
                </label>
                <label className="block text-sm font-semibold sm:col-span-2">
                  Email
                  <input required type="email" className={`${field} mt-1.5 font-normal`} placeholder="you@example.com" value={form.email} onChange={set("email")} autoComplete="email" />
                </label>

                <fieldset className="sm:col-span-2">
                  <legend className="text-sm font-semibold">Service needed</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((o) => (
                      <button
                        type="button"
                        key={o}
                        onClick={() => setService(o)}
                        aria-pressed={service === o}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                          service === o ? "border-primary bg-primary text-on-primary" : "border-line bg-bg hover:border-primary"
                        }`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="block text-sm font-semibold sm:col-span-2">
                  Message <span className="font-normal text-muted">(rooms, size, preferred dates…)</span>
                  <textarea rows={4} className={`${field} mt-1.5 resize-none font-normal`} placeholder="Tell us about your project" value={form.message} onChange={set("message")} />
                </label>

                <label className="flex cursor-pointer items-start gap-3 text-sm sm:col-span-2">
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[var(--primary)]" />
                  <span className="text-muted">
                    I have read and agree to the{" "}
                    <button type="button" onClick={onOpenTerms} className="font-semibold text-primary underline underline-offset-2">
                      Terms & Conditions
                    </button>{" "}
                    and consent to being contacted about my enquiry.
                  </span>
                </label>

                {(err || status === "error") && (
                  <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    {err || "Something went wrong sending your enquiry. Please try again or call us."}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-on-primary transition hover:bg-primary-dark disabled:opacity-70 sm:col-span-2"
                >
                  {status === "sending" ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <><Send size={18} /> Send my enquiry</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

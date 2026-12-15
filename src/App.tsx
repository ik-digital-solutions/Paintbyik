import { useCallback, useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { Faq, Process, Reviews, Services } from "./components/Sections";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import TermsModal from "./components/TermsModal";
import { BUSINESS } from "./data";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("bw-theme") || "terracotta");
  const [service, setService] = useState("");
  const [termsOpen, setTermsOpen] = useState(false);
  const closeTerms = useCallback(() => setTermsOpen(false), []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("bw-theme", theme);
  }, [theme]);

  return (
    <>
      <Header theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <Services onPick={setService} />
        <Process />
        <Reviews />
        <Faq onOpenTerms={() => setTermsOpen(true)} />
        <Contact service={service} setService={setService} onOpenTerms={() => setTermsOpen(true)} />
      </main>
      <Footer onOpenTerms={() => setTermsOpen(true)} />

      {/* Mobile quick-action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-bg/90 p-3 backdrop-blur-lg md:hidden">
        <a href={BUSINESS.phoneHref} className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-surface py-3 text-sm font-semibold">
          <Phone size={16} /> Call
        </a>
        <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-surface py-3 text-sm font-semibold">
          <MessageCircle size={16} /> WhatsApp
        </a>
        <a href="#contact" className="flex flex-[1.3] items-center justify-center rounded-full bg-primary py-3 text-sm font-semibold text-on-primary">
          Free quote
        </a>
      </div>

      {termsOpen && <TermsModal onClose={closeTerms} />}
    </>
  );
}

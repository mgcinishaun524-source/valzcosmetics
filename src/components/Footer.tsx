import React, { memo, useState, useCallback } from "react";
import { Mail, Phone, MapPin, Instagram, Facebook, Award } from "lucide-react";
import Logo from "./Logo";
import { BOUTIQUE_CONTACT } from "../data";

function Footer() {
  const [emailInput, setEmailInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmailInput("");
      }, 5000);
    }
  }, [emailInput]);

  return (
    <footer
      id="premium-footer"
      role="contentinfo"
      aria-labelledby="footer-heading"
      className="bg-white border-t border-luxury-rose/40 text-neutral-800"
    >
      <h2 id="footer-heading" className="sr-only">Site footer and information</h2>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-luxury-rose/30">
        <div className="lg:col-span-6 space-y-4">
          <h3
            id="newsletter-heading"
            className="font-serif text-2xl md:text-3xl text-luxury-dark font-medium tracking-tight"
          >
            Subscribe to the <span className="italic text-luxury-ruby">Valz Gazette</span>
          </h3>
          <p className="font-sans text-xs md:text-sm text-neutral-500 font-light leading-relaxed max-w-md">
            Receive exclusive updates on masterclass invitationals, private store bookings at Federal Centre, and botanical collection previews.
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-center">
          <form
            onSubmit={handleSubmit}
            aria-labelledby="newsletter-heading"
            className="flex flex-col sm:flex-row gap-3 w-full max-w-lg"
          >
            <div className="relative flex-1">
              <Mail
                aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"
              />
              <label htmlFor="newsletter-email" className="sr-only">Email address for newsletter</label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Enter your email address"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                autoComplete="email"
                className="w-full pl-11 pr-4 py-4 bg-neutral-50 border border-luxury-rose/50 rounded-sm text-xs font-sans placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-luxury-ruby focus:border-luxury-ruby focus-visible:outline-none"
              />
            </div>
            <button
              type="submit"
              aria-label="Subscribe to Valz Gazette newsletter"
              className="px-8 py-4 bg-luxury-dark text-luxury-rose hover:bg-luxury-ruby hover:text-white text-xs uppercase font-sans tracking-[0.2em] font-bold transition-all duration-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-ruby focus-visible:outline-none"
            >
              Subscribe
            </button>
          </form>
          {submitted && (
            <p
              role="status"
              aria-live="polite"
              className="text-[11px] text-luxury-ruby font-medium font-sans mt-3"
            >
              ✓ Indulgence confirmed. Welcome to Valz Cosmetics.
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
        <div className="space-y-6">
          <a
            href="#top"
            aria-label="Return to top of Valz Cosmetics homepage"
            className="block transition-transform hover:scale-102 pb-2 focus:outline-none focus:ring-2 focus:ring-luxury-ruby rounded-sm p-1"
          >
            <Logo variant="horizontal" theme="light" />
          </a>
          <p className="font-sans text-xs text-neutral-500 leading-relaxed font-light">
            Luxury dermal science fused with organic Bulawayo rose bio-actives. Serving conscious opulence to cosmetic connoisseurs of Zimbabwe.
          </p>
          <div className="flex space-x-3 text-neutral-600">
            <a
              href="https://www.instagram.com/valzcosmetics25?igsh=ZTZ1ZHpoOWZvNHN6"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Valz Cosmetics Instagram page (opens in new tab)"
              className="p-2 border border-luxury-rose hover:border-luxury-ruby hover:text-luxury-ruby transition-colors duration-200 rounded-full focus:outline-none focus:ring-2 focus:ring-luxury-ruby focus-visible:outline-none"
            >
              <Instagram aria-hidden="true" className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/marketplace/profile/100088390063592/?ref=permalink&tab=listings&mibextid=dXMIcH"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Valz Cosmetics Facebook Marketplace (opens in new tab)"
              className="p-2 border border-luxury-rose hover:border-luxury-ruby hover:text-luxury-ruby transition-colors duration-200 rounded-full focus:outline-none focus:ring-2 focus:ring-luxury-ruby focus-visible:outline-none"
            >
              <Facebook aria-hidden="true" className="w-4 h-4" />
            </a>
          </div>
        </div>

        <nav aria-label="Corporate navigation" className="space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-bold font-sans">Corporate Navigation</p>
          <ul className="space-y-3 text-xs font-sans text-neutral-600 font-light">
            <li>
              <a href="#story" className="hover:text-luxury-ruby transition-colors focus:outline-none focus:ring-2 focus:ring-luxury-ruby rounded-sm px-1 focus-visible:outline-none">
                Our Radiance Mission
              </a>
            </li>
            <li>
              <a href="#collection" className="hover:text-luxury-ruby transition-colors focus:outline-none focus:ring-2 focus:ring-luxury-ruby rounded-sm px-1 focus-visible:outline-none">
                Bespoke Catalog
              </a>
            </li>
            <li>
              <a href="#boutique" className="hover:text-luxury-ruby transition-colors focus:outline-none focus:ring-2 focus:ring-luxury-ruby rounded-sm px-1 focus-visible:outline-none">
                Flagship Boutique
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-luxury-ruby transition-colors focus:outline-none focus:ring-2 focus:ring-luxury-ruby rounded-sm px-1 focus-visible:outline-none">
                Patron Chronicles
              </a>
            </li>
          </ul>
        </nav>

        <div aria-labelledby="flagship-heading" className="space-y-4">
          <p
            id="flagship-heading"
            className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-bold font-sans"
          >
            Flagship Sanctuary
          </p>
          <address className="not-italic">
            <ul className="space-y-3 text-xs font-sans text-neutral-600 font-light">
              <li className="flex items-start space-x-2">
                <MapPin aria-hidden="true" className="w-4 h-4 text-luxury-ruby flex-shrink-0 mt-0.5" />
                <span>Shop 5, Federal Centre,<br />Bulawayo, Zimbabwe</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone aria-hidden="true" className="w-4 h-4 text-luxury-ruby flex-shrink-0" />
                <a
                  href={`tel:${BOUTIQUE_CONTACT.raw}`}
                  aria-label={`Call Valz Cosmetics at ${BOUTIQUE_CONTACT.formatted}`}
                  className="hover:text-luxury-ruby transition-colors focus:outline-none focus:ring-2 focus:ring-luxury-ruby rounded-sm px-1 focus-visible:outline-none"
                >
                  {BOUTIQUE_CONTACT.formatted}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <aside aria-labelledby="seal-heading" className="bg-neutral-50 p-6 border border-luxury-rose/40 rounded-sm space-y-4">
          <div className="flex items-center space-x-2 text-luxury-ruby">
            <Award aria-hidden="true" className="w-5 h-5" />
            <p id="seal-heading" className="font-serif text-sm">Seal of Assurance</p>
          </div>
          <p className="font-sans text-[11px] text-neutral-500 leading-relaxed font-light">
            All Valz skin remedies undergo individual dermatologist batch verification to exceed high prestige benchmarks. Guaranteed non-comedogenic and organic.
          </p>
        </aside>
      </div>

      <div className="bg-neutral-50 border-t border-luxury-rose/20 py-8 text-center text-[10px] uppercase tracking-widest text-neutral-400 font-sans font-medium">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Valz Cosmetics. All prestige rights reserved.</p>
          <nav aria-label="Legal links" className="flex space-x-6 text-neutral-400">
            <a
              href="#"
              className="hover:text-luxury-ruby transition-colors focus:outline-none focus:ring-2 focus:ring-luxury-ruby rounded-sm px-1 focus-visible:outline-none"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-luxury-ruby transition-colors focus:outline-none focus:ring-2 focus:ring-luxury-ruby rounded-sm px-1 focus-visible:outline-none"
            >
              Delivery & Concierge
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);

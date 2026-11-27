import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/lakesData';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#consultation' },
] as const;

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 border-b border-[#E1E1E1]'
          : 'bg-[#F4F4F4]/95 border-b border-[#E1E1E1]/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center shrink-0 whitespace-nowrap focus-visible:rounded"
          aria-label="Lakes Landscapes — Back to top"
        >
          <img
            src="/src/assets/images/logo_wordmark.png"
            alt="Lakes Landscapes"
            width={184}
            height={22}
            className="h-6 sm:h-[26px] w-auto object-contain"
          />
        </a>

        {/* Zone 2: 5 Clean Single-Line Anchor Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#080808]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[#080808]/85 hover:text-[#00471C] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#00471C] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Consultation CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#consultation"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#00471C] hover:bg-[#013A17] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Book Free Consultation
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#080808] hover:bg-[#E1E1E1]/60 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-200 border-b border-[#E1E1E1] bg-white ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-b-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-6 py-5 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-base font-medium text-[#080808] hover:text-[#00471C] border-b border-[#E1E1E1]/70 last:border-b-0 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="#consultation"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center w-full py-3 px-4 text-sm font-semibold text-white bg-[#00471C] hover:bg-[#013A17] rounded-md transition-colors"
            >
              Book Your Free Consultation
            </a>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center w-full py-2.5 px-4 text-sm font-medium text-[#00471C] border border-[#00471C]/30 rounded-md hover:bg-[#F4F4F4] transition-colors"
            >
              Call {BUSINESS_INFO.contactPerson} — {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

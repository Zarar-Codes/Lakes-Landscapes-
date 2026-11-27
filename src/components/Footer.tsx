import React from 'react';
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/lakesData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D1912] text-[#F4F4F4] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3 focus-visible:rounded"
              aria-label="Lakes Landscapes — Back to top"
            >
              {/* Crisp white-and-gold pine-L mark faithful to official Lakes Landscapes identity */}
              <span className="inline-flex items-center bg-white rounded-md px-3.5 py-2">
                <img
                  src="/src/assets/images/logo_wordmark.png"
                  alt="Lakes Landscapes"
                  width={176}
                  height={21}
                  className="h-5 w-auto object-contain"
                />
              </span>
            </a>
            <p className="text-sm text-[#B7C9BE] leading-relaxed max-w-sm">
              Ajax-based hardscape construction and landscaping specialists established in{' '}
              {BUSINESS_INFO.established}. {BUSINESS_INFO.positioningLine}
            </p>
            <div className="pt-1">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#FCB614] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#FCB614]" aria-hidden="true" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Services Anchor Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-mono tracking-wider text-[#FCB614] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B7C9BE]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore & Contact */}
          <div className="md:col-span-4 space-y-6">
            <div>
              <h3 className="text-xs font-mono tracking-wider text-[#FCB614] mb-4">
                Navigation
              </h3>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#B7C9BE]">
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
                <a href="#studio-3d" className="hover:text-white transition-colors">
                  3D Preview
                </a>
                <a href="#our-work" className="hover:text-white transition-colors">
                  Project Gallery
                </a>
                <a href="#process" className="hover:text-white transition-colors">
                  Process
                </a>
                <a href="#consultation" className="hover:text-white transition-colors">
                  Consultation
                </a>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5 space-y-2.5 text-sm">
              <p className="text-xs font-mono tracking-wider text-[#FCB614] mb-2">
                Contact {BUSINESS_INFO.contactPerson}
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white hover:text-[#FCB614] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B7C9BE] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-2.5 text-[#B7C9BE] hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#B7C9BE] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <p className="flex items-center gap-2.5 text-[#B7C9BE]">
                <MapPin className="w-4 h-4 text-[#B7C9BE] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.location}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#B7C9BE]/80">
          <p>
            © {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            Ajax, Ontario · Serving Durham Region, Toronto GTA, York, Peel, Northumberland &amp; Peterborough
          </p>
        </div>
      </div>
    </footer>
  );
};

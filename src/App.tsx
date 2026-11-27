import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Instagram, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  PROCESS_STEPS,
  PROJECT_TYPE_OPTIONS,
  STRENGTHS,
} from './data/lakesData';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { HardscapeStudio3D } from './components/HardscapeStudio3D';
import { PortfolioSection } from './components/PortfolioSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { OptimizedImage } from './components/OptimizedImage';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<string>(
    PROJECT_TYPE_OPTIONS[0]
  );
  const [referenceNote, setReferenceNote] = useState<string>('');

  const scrollToConsultation = (projectType?: string, note?: string) => {
    if (projectType) setSelectedProjectType(projectType);
    if (note) setReferenceNote(note);
    const el = document.getElementById('consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F4F4F4] text-[#080808]">
      <Navbar />

      <main className="flex-1">
        {/* ============================================================
            SECTION 01 — HERO: STRONG FIRST IMPRESSION
           ============================================================ */}
        <section
          aria-labelledby="hero-heading"
          className="relative bg-[#0D1912] text-white overflow-hidden"
        >
          {/* Full-bleed genuine Lakes Landscapes completed patio photograph (eager + fetchPriority high) */}
          <div className="absolute inset-0">
            <OptimizedImage
              srcSm="/src/assets/images/hero_patio_sm.webp"
              srcLg="/src/assets/images/hero_patio_lg.webp"
              sizes="100vw"
              alt="Large custom grey interlocking stone patio completed by Lakes Landscapes in Ontario"
              width={1600}
              height={1200}
              priority
              className="w-full h-full object-cover object-center"
            />
            {/* Measured architectural contrast scrim (>= 4.5:1 text contrast) */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0D1912]/92 via-[#0D1912]/72 to-[#0D1912]/35"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0D1912]/80 via-transparent to-[#0D1912]/25"
              aria-hidden="true"
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-mono tracking-wider text-[#FCB614] mb-5">
                Ajax, Ontario · Hardscape Construction &amp; Landscaping
              </p>

              <motion.h1
                id="hero-heading"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-[2.4rem] sm:text-[3.25rem] lg:text-[4rem] font-bold tracking-tight text-white leading-[1.06] mb-6"
              >
                Outdoor Spaces Built to Make an Impression.
              </motion.h1>

              <p className="text-base sm:text-lg lg:text-[1.15rem] text-[#F4F4F4]/90 leading-relaxed max-w-2xl mb-9">
                From interlocking patios and natural stone features to retaining walls, driveways
                and complete outdoor improvements, Lakes Landscapes brings your outdoor vision to
                life.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#consultation"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#080808] bg-[#FCB614] hover:bg-[#e5a40e] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Book Your Free Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#our-work"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-md transition-colors whitespace-nowrap"
                >
                  Explore Our Projects
                </a>
              </div>
            </div>

            {/* Quiet Unboxed Fact Strip (Zero pill badges, tabular clarity) */}
            <div className="mt-16 pt-7 border-t border-white/20 grid sm:grid-cols-3 gap-6 max-w-4xl text-sm">
              <div>
                <p className="text-xs font-mono text-[#B7C9BE] mb-1">Established</p>
                <p className="font-medium text-white">
                  {BUSINESS_INFO.established} · {BUSINESS_INFO.location}
                </p>
              </div>
              <div>
                <p className="text-xs font-mono text-[#B7C9BE] mb-1">Core Craft</p>
                <p className="font-medium text-white">
                  Interlock, Retaining Walls &amp; Natural Stone
                </p>
              </div>
              <div>
                <p className="text-xs font-mono text-[#B7C9BE] mb-1">Direct Consultation</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-medium text-white hover:text-[#FCB614] transition-colors"
                >
                  {BUSINESS_INFO.contactPerson} — {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 02 — INTRODUCTION & BUSINESS POSITIONING
           ============================================================ */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="py-24 lg:py-28 bg-[#F4F4F4]"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Editorial Narrative */}
              <div className="lg:col-span-6">
                <p className="text-xs font-mono tracking-wider text-[#3D7252] mb-3">
                  About Lakes Landscapes · Est. {BUSINESS_INFO.established}
                </p>
                <h2
                  id="about-heading"
                  className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#080808] leading-[1.12] mb-6"
                >
                  Thoughtfully Built Outdoor Spaces. Quality You Can See.
                </h2>
                <p className="text-base sm:text-[17px] text-[#080808]/90 font-medium leading-relaxed mb-5">
                  {BUSINESS_INFO.positioningLine}
                </p>
                <p className="text-base text-[#5F6360] leading-relaxed mb-5">
                  Established in {BUSINESS_INFO.established} and based in Ajax, Ontario, Lakes
                  Landscapes is a full-service hardscape construction and landscaping contractor. We
                  specialise in interlocking stone patios and walkways, retaining walls, natural
                  stone features, driveways, fences, decks, grading, and planting.
                </p>
                <p className="text-base text-[#5F6360] leading-relaxed mb-8">
                  We work closely with homeowners to move from initial ideas and material inspiration
                  through site preparation and finished construction—delivering cohesive front yards,
                  backyards, and entrances that hold their lines and finish over time.
                </p>

                <div className="grid grid-cols-2 gap-6 py-6 border-y border-[#E1E1E1] mb-8">
                  <div>
                    <p className="text-xs font-mono text-[#3D7252] mb-1">Home Base</p>
                    <p className="text-sm sm:text-base font-semibold text-[#080808]">
                      Ajax, Ontario
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-[#3D7252] mb-1">Project Scope</p>
                    <p className="text-sm sm:text-base font-semibold text-[#080808]">
                      Start-to-Finish Construction
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#consultation"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#00471C] hover:bg-[#013A17] rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>Start With a Free Consultation</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#studio-3d"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00471C] hover:text-[#3D7252] underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    Try the 3D Layout Preview
                  </a>
                </div>
              </div>

              {/* Right Dual-Image Architectural Spread */}
              <div className="lg:col-span-6 grid grid-cols-12 gap-5 items-end">
                <div className="col-span-8 overflow-hidden rounded-lg bg-white border border-[#E1E1E1] aspect-[3/4]">
                  <OptimizedImage
                    srcSm="/src/assets/images/frontyard_1_sm.webp"
                    srcLg="/src/assets/images/frontyard_1_lg.webp"
                    sizes="(max-width: 1024px) 66vw, 33vw"
                    alt="Completed front yard transformation with grey cobble walkway and raised interlock patio"
                    width={1200}
                    height={1600}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-4 space-y-4">
                  <div className="overflow-hidden rounded-lg bg-white border border-[#E1E1E1] aspect-[3/4]">
                    <OptimizedImage
                      srcSm="/src/assets/images/walkway_garden_sm.webp"
                      srcLg="/src/assets/images/walkway_garden_lg.webp"
                      sizes="(max-width: 1024px) 33vw, 18vw"
                      alt="Detail of black stone raised garden bed with recessed lighting along grey interlock walkway"
                      width={1200}
                      height={1600}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-[#5F6360] leading-relaxed">
                    Detail craft: integrated stone garden beds, clean borders, and exterior step
                    lighting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 03 — SERVICES: CLEAR CUSTOMER PATHWAYS
           ============================================================ */}
        <ServicesSection
          onSelectService={(projectOption) => scrollToConsultation(projectOption)}
        />

        {/* ============================================================
            INTERACTIVE 3D ARCHITECTURAL HARDSCAPE STUDIO (Three.js)
           ============================================================ */}
        <HardscapeStudio3D
          onRequestConsultation={(consultType) => scrollToConsultation(consultType)}
        />

        {/* ============================================================
            SECTION 04 — FEATURED PROJECT PORTFOLIO
           ============================================================ */}
        <PortfolioSection
          onDiscussProject={(projectName) =>
            scrollToConsultation(undefined, projectName)
          }
        />

        {/* ============================================================
            SECTION 05 — WHY CHOOSE LAKES LANDSCAPES?
           ============================================================ */}
        <section
          aria-labelledby="why-heading"
          className="py-24 lg:py-28 bg-white border-y border-[#E1E1E1]"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
              {/* Left Sticky Architectural Visual Pair */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="overflow-hidden rounded-lg bg-[#F4F4F4] aspect-[4/3] lg:flex-1">
                  <OptimizedImage
                    srcSm="/src/assets/images/porch_red_sm.webp"
                    srcLg="/src/assets/images/porch_red_lg.webp"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    alt="Natural stone porch overlay and finished front entrance masonry by Lakes Landscapes"
                    width={1440}
                    height={1080}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-lg bg-[#F4F4F4] aspect-[16/9]">
                  <OptimizedImage
                    srcSm="/src/assets/images/raised_railing_sm.webp"
                    srcLg="/src/assets/images/raised_railing_lg.webp"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    alt="Raised interlocking stone patio finished with black aluminum railing"
                    width={1200}
                    height={1600}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right Verified Strengths List (No generic icon card row) */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="pb-10 border-b border-[#E1E1E1]">
                  <p className="text-xs font-mono tracking-wider text-[#3D7252] mb-3">
                    Why Choose Lakes Landscapes
                  </p>
                  <h2
                    id="why-heading"
                    className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#080808] leading-[1.14]"
                  >
                    Focused Hardscape Expertise, Clear Scope &amp; Direct Accountability.
                  </h2>
                </div>

                <div className="divide-y divide-[#E1E1E1]">
                  {STRENGTHS.map((item) => (
                    <div
                      key={item.number}
                      className="py-7 grid sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                    >
                      <span className="sm:col-span-2 text-sm font-mono tabular-nums text-[#3D7252] font-medium">
                        {item.number}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="text-lg sm:text-xl font-semibold text-[#080808] mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#5F6360] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 06 — THE PROJECT PROCESS
           ============================================================ */}
        <section
          id="process"
          aria-labelledby="process-heading"
          className="py-24 lg:py-28 bg-[#F4F4F4]"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-12 gap-8 items-end pb-14 border-b border-[#E1E1E1]">
              <div className="lg:col-span-7">
                <p className="text-xs font-mono tracking-wider text-[#3D7252] mb-3">
                  How We Work
                </p>
                <h2
                  id="process-heading"
                  className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#080808] leading-[1.12]"
                >
                  From Your First Idea to the Finished Outdoor Space.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base text-[#5F6360] leading-relaxed">
                  A straightforward four-stage workflow designed to keep communication clear from
                  your initial call through final stonework and cleanup.
                </p>
              </div>
            </div>

            <div className="mt-14 grid lg:grid-cols-12 gap-10 items-start">
              {/* Four-Step Timeline */}
              <div className="lg:col-span-7 divide-y divide-[#E1E1E1] border-b border-[#E1E1E1]">
                {PROCESS_STEPS.map((stage) => (
                  <div
                    key={stage.step}
                    className="py-7 first:pt-0 grid sm:grid-cols-12 gap-3 sm:gap-5 items-baseline"
                  >
                    <p className="sm:col-span-3 text-xs font-mono tabular-nums tracking-wider text-[#00471C] font-medium">
                      Step {stage.step}
                    </p>
                    <div className="sm:col-span-9">
                      <h3 className="text-xl font-semibold text-[#080808] mb-2">
                        {stage.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#5F6360] leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Supporting Project Craft Photography */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-lg bg-white border border-[#E1E1E1] aspect-[3/4]">
                  <OptimizedImage
                    srcSm="/src/assets/images/claremont_2_sm.webp"
                    srcLg="/src/assets/images/claremont_2_lg.webp"
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    alt="Finished black stone steps and grey interlock patio construction"
                    width={1200}
                    height={1600}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-lg bg-white border border-[#E1E1E1] aspect-[3/4] mt-8">
                  <OptimizedImage
                    srcSm="/src/assets/images/front_porch_sm.webp"
                    srcLg="/src/assets/images/front_porch_lg.webp"
                    sizes="(max-width: 1024px) 50vw, 22vw"
                    alt="Completed front porch stone overlay with black aluminum railings"
                    width={1200}
                    height={1600}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 07 — BUILT WORK PROOF & DIRECT COMMUNICATION
            (Honest evidence-led proof section — zero fabricated reviews)
           ============================================================ */}
        <section
          aria-labelledby="proof-heading"
          className="py-20 lg:py-24 bg-white border-t border-[#E1E1E1]"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-mono tracking-wider text-[#3D7252] mb-3">
                  See Ongoing Craftsmanship
                </p>
                <h2
                  id="proof-heading"
                  className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#080808] leading-[1.15] mb-4"
                >
                  Work You Can Inspect Up Close—And Talk Through Directly With Olly.
                </h2>
                <p className="text-base text-[#5F6360] leading-relaxed mb-7">
                  Every photograph on this website comes from real residential builds completed by
                  Lakes Landscapes—including Project Claremont, Project Esther, Project Divine, and
                  front-yard transformations across Durham Region and the GTA. Follow our latest
                  installations on Instagram or speak directly with Olly about your property.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#00471C] hover:bg-[#013A17] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Instagram className="w-4 h-4 text-[#FCB614]" aria-hidden="true" />
                    <span>Follow {BUSINESS_INFO.instagramHandle}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-80" aria-hidden="true" />
                  </a>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#00471C] border border-[#00471C]/30 hover:bg-[#F4F4F4] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  {
                    sm: '/src/assets/images/esther_3_sm.webp',
                    alt: 'Lakes Landscapes site sign along completed walkway and retaining wall',
                    label: 'Project Esther',
                  },
                  {
                    sm: '/src/assets/images/divine_2_sm.webp',
                    alt: 'Custom backlit home address sign on raised stone garden bed',
                    label: 'Project Divine',
                  },
                  {
                    sm: '/src/assets/images/front_stairs_sm.webp',
                    alt: 'Completed black stone staircase and retaining wall',
                    label: 'Stone Staircase',
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href="#our-work"
                    className="group block overflow-hidden rounded-lg bg-[#F4F4F4] border border-[#E1E1E1]"
                  >
                    <div className="aspect-[3/4] overflow-hidden">
                      <OptimizedImage
                        srcSm={item.sm}
                        sizes="(max-width: 768px) 33vw, 200px"
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="px-3 py-2.5 text-xs font-medium text-[#080808] truncate">
                      {item.label}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            SECTION 08 (SERVICE AREA) & SECTION 09 (CONSULTATION CTA + FORM)
           ============================================================ */}
        <ConsultationSection
          selectedProjectType={selectedProjectType}
          referenceNote={referenceNote}
        />
      </main>

      {/* ============================================================
          SECTION 10 — FOOTER
         ============================================================ */}
      <Footer />
    </div>
  );
}

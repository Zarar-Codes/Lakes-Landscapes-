import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/lakesData';
import { OptimizedImage } from './OptimizedImage';

interface ServicesSectionProps {
  onSelectService: (projectOption: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const [featured, stoneWork, driveways, ...horizontalServices] = SERVICES;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-24 lg:py-28 bg-white border-y border-[#E1E1E1]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end pb-14 border-b border-[#E1E1E1]">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-wider text-[#3D7252] mb-3">
              Services &amp; Capabilities
            </p>
            <h2
              id="services-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#080808] leading-[1.12]"
            >
              Hardscape Construction &amp; Complete Outdoor Improvements.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#5F6360] leading-relaxed">
              Every project is structured around lasting stonework, proper base preparation, and
              clean transitions between patios, walls, entrances, woodwork, and softscaping.
            </p>
          </div>
        </div>

        {/* 01. LARGE FEATURED SERVICE — Asymmetric Split with Primary + Detail Photo */}
        <article className="py-16 border-b border-[#E1E1E1]">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono tabular-nums text-[#3D7252] mb-3">
                  {featured.number}. Featured Service
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#080808] mb-5">
                  {featured.title}
                </h3>
                <p className="text-base text-[#5F6360] leading-relaxed mb-7">
                  {featured.summary}
                </p>

                <ul className="space-y-3 border-t border-[#E1E1E1] pt-6 mb-8">
                  {featured.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 text-sm sm:text-[15px] text-[#080808]"
                    >
                      <span
                        className="font-mono text-xs text-[#3D7252] shrink-0"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onSelectService(featured.projectOptionValue)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#00471C] hover:bg-[#013A17] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{featured.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-8 overflow-hidden rounded-lg bg-[#F4F4F4] aspect-[4/3] sm:aspect-auto sm:min-h-[400px]">
                <OptimizedImage
                  srcSm={featured.imageSm}
                  srcLg={featured.imageLg}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  alt={featured.imageAlt}
                  width={1440}
                  height={1080}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              {featured.secondaryImageSm && (
                <div className="sm:col-span-4 overflow-hidden rounded-lg bg-[#F4F4F4] aspect-[4/3] sm:aspect-auto sm:min-h-[400px]">
                  <OptimizedImage
                    srcSm={featured.secondaryImageSm}
                    srcLg={featured.secondaryImageLg}
                    sizes="(max-width: 1024px) 100vw, 22vw"
                    alt={featured.secondaryImageAlt || featured.title}
                    width={1200}
                    height={1600}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              )}
            </div>
          </div>
        </article>

        {/* 02 & 03. TWO IMAGE-LED SUPPORTING SERVICES — Asymmetric 7/5 Editorial Pair */}
        <div className="py-16 border-b border-[#E1E1E1] grid lg:grid-cols-12 gap-12 lg:gap-10">
          {/* 02. Retaining Walls & Natural Stone */}
          <article className="lg:col-span-7 flex flex-col">
            <div className="overflow-hidden rounded-lg bg-[#F4F4F4] aspect-[16/10] mb-6">
              <OptimizedImage
                srcSm={stoneWork.imageSm}
                srcLg={stoneWork.imageLg}
                sizes="(max-width: 1024px) 100vw, 55vw"
                alt={stoneWork.imageAlt}
                width={1600}
                height={760}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <p className="text-xs font-mono tabular-nums text-[#3D7252] mb-2">
              {stoneWork.number}. Structural Stonework
            </p>
            <h3 className="text-2xl font-semibold tracking-tight text-[#080808] mb-3">
              {stoneWork.title}
            </h3>
            <p className="text-sm sm:text-base text-[#5F6360] leading-relaxed mb-5 max-w-2xl">
              {stoneWork.summary}
            </p>
            <p className="text-xs sm:text-sm text-[#080808]/80 mb-6">
              {stoneWork.highlights.join('  ·  ')}
            </p>
            <div className="mt-auto">
              <button
                type="button"
                onClick={() => onSelectService(stoneWork.projectOptionValue)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00471C] hover:text-[#3D7252] transition-colors whitespace-nowrap cursor-pointer group"
              >
                <span className="border-b border-[#00471C]/40 pb-0.5 group-hover:border-[#00471C]">
                  {stoneWork.ctaLabel}
                </span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </article>

          {/* 03. Driveways & Front Entrances */}
          <article className="lg:col-span-5 flex flex-col">
            <div className="overflow-hidden rounded-lg bg-[#F4F4F4] aspect-[4/3] lg:aspect-[5/4] mb-6">
              <OptimizedImage
                srcSm={driveways.imageSm}
                srcLg={driveways.imageLg}
                sizes="(max-width: 1024px) 100vw, 38vw"
                alt={driveways.imageAlt}
                width={1200}
                height={1500}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <p className="text-xs font-mono tabular-nums text-[#3D7252] mb-2">
              {driveways.number}. Curb Appeal &amp; Access
            </p>
            <h3 className="text-2xl font-semibold tracking-tight text-[#080808] mb-3">
              {driveways.title}
            </h3>
            <p className="text-sm sm:text-base text-[#5F6360] leading-relaxed mb-5">
              {driveways.summary}
            </p>
            <p className="text-xs sm:text-sm text-[#080808]/80 mb-6">
              {driveways.highlights.join('  ·  ')}
            </p>
            <div className="mt-auto">
              <button
                type="button"
                onClick={() => onSelectService(driveways.projectOptionValue)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#00471C] hover:text-[#3D7252] transition-colors whitespace-nowrap cursor-pointer group"
              >
                <span className="border-b border-[#00471C]/40 pb-0.5 group-hover:border-[#00471C]">
                  {driveways.ctaLabel}
                </span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </article>
        </div>

        {/* 04, 05, 06. HORIZONTAL SERVICE OVERVIEW — Clean Architectural Rows */}
        <div className="pt-8 divide-y divide-[#E1E1E1]">
          {horizontalServices.map((service) => (
            <article
              key={service.id}
              className="py-10 grid md:grid-cols-12 gap-6 lg:gap-10 items-center"
            >
              <div className="md:col-span-3 lg:col-span-3">
                <div className="overflow-hidden rounded-lg bg-[#F4F4F4] aspect-[16/10]">
                  <OptimizedImage
                    srcSm={service.imageSm}
                    srcLg={service.imageLg}
                    sizes="(max-width: 768px) 100vw, 24vw"
                    alt={service.imageAlt}
                    width={1200}
                    height={1600}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                  />
                </div>
              </div>

              <div className="md:col-span-6 lg:col-span-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-xs font-mono tabular-nums text-[#3D7252]">
                    {service.number}.
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#080808]">
                    {service.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] text-[#5F6360] leading-relaxed mb-3">
                  {service.summary}
                </p>
                <p className="text-xs text-[#080808]/75">
                  {service.highlights.join('  ·  ')}
                </p>
              </div>

              <div className="md:col-span-3 lg:col-span-3 flex md:justify-end">
                <button
                  type="button"
                  onClick={() => onSelectService(service.projectOptionValue)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#00471C] border border-[#00471C]/30 hover:bg-[#00471C] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

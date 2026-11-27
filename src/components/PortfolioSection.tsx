import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/lakesData';
import { OptimizedImage } from './OptimizedImage';

type FilterCategory =
  | 'All Projects'
  | 'Patios & Pools'
  | 'Front Entrances'
  | 'Walls & Steps'
  | 'Turf & Recreation';

const FILTER_TABS: FilterCategory[] = [
  'All Projects',
  'Patios & Pools',
  'Front Entrances',
  'Walls & Steps',
  'Turf & Recreation',
];

interface LightboxState {
  project: PortfolioProject;
  imageIndex: number;
}

interface PortfolioSectionProps {
  onDiscussProject: (projectName: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onDiscussProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All Projects');
  const [activeThumbs, setActiveThumbs] = useState<Record<string, number>>({});
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                imageIndex: (prev.imageIndex + 1) % prev.project.images.length,
              }
            : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                imageIndex:
                  (prev.imageIndex - 1 + prev.project.images.length) %
                  prev.project.images.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const featuredProject =
    activeCategory === 'All Projects' ? filteredProjects[0] : null;
  const remainingProjects = featuredProject
    ? filteredProjects.slice(1)
    : filteredProjects;

  return (
    <section
      id="our-work"
      aria-labelledby="portfolio-heading"
      className="py-24 lg:py-28 bg-[#F4F4F4]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#E1E1E1]">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-[#3D7252] mb-3">
              Completed Project Portfolio
            </p>
            <h2
              id="portfolio-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#080808] leading-[1.12]"
            >
              Real Projects Completed Across Ajax, Durham &amp; the GTA.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-lg border border-[#E1E1E1] self-start lg:self-end"
          >
            {FILTER_TABS.map((cat) => (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#00471C] text-white'
                    : 'text-[#5F6360] hover:text-[#080808]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FEATURED CASE STUDY SHOWCASE (Project Divine when viewing All) */}
        {featuredProject && (
          <article className="mt-14 pb-16 border-b border-[#E1E1E1]">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Primary Large Landscape Image */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      project: featuredProject,
                      imageIndex: activeThumbs[featuredProject.id] ?? 0,
                    })
                  }
                  className="group relative overflow-hidden rounded-lg bg-[#14241B] aspect-[16/10] w-full text-left cursor-pointer"
                  aria-label={`View full-size photograph of ${featuredProject.name}`}
                >
                  <OptimizedImage
                    srcSm={
                      featuredProject.images[activeThumbs[featuredProject.id] ?? 0].sm
                    }
                    srcLg={
                      featuredProject.images[activeThumbs[featuredProject.id] ?? 0].lg
                    }
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    alt={
                      featuredProject.images[activeThumbs[featuredProject.id] ?? 0].alt
                    }
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 flex items-end justify-between gap-4">
                    <p className="text-xs sm:text-sm text-white/95">
                      {
                        featuredProject.images[activeThumbs[featuredProject.id] ?? 0]
                          .caption
                      }
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white bg-black/55 px-3 py-1.5 rounded-md whitespace-nowrap shrink-0">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Larger</span>
                    </span>
                  </div>
                </button>

                {/* Supporting Detail Thumbnails */}
                <div className="grid grid-cols-3 gap-4">
                  {featuredProject.images.map((img, idx) => {
                    const isSelected = (activeThumbs[featuredProject.id] ?? 0) === idx;
                    return (
                      <button
                        key={img.sm}
                        type="button"
                        onClick={() =>
                          setActiveThumbs((prev) => ({
                            ...prev,
                            [featuredProject.id]: idx,
                          }))
                        }
                        className={`overflow-hidden rounded-md aspect-[16/10] border-2 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#00471C] opacity-100'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                        aria-label={`Preview angle ${idx + 1} of ${featuredProject.name}`}
                      >
                        <OptimizedImage
                          srcSm={img.sm}
                          sizes="240px"
                          alt={img.alt}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project Case Study Information */}
              <div className="lg:col-span-4 bg-white border border-[#E1E1E1] rounded-lg p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5F6360] mb-3">
                    <span className="font-mono text-[#3D7252]">Featured Project</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredProject.categoryLabel}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#080808] mb-4">
                    {featuredProject.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5F6360] leading-relaxed mb-7">
                    {featuredProject.summary}
                  </p>

                  <div className="border-t border-[#E1E1E1] pt-6">
                    <p className="text-xs font-mono text-[#3D7252] mb-3">
                      Completed Elements
                    </p>
                    <ul className="space-y-2.5">
                      {featuredProject.visibleElements.map((el) => (
                        <li
                          key={el}
                          className="text-sm text-[#080808] flex items-baseline gap-2.5"
                        >
                          <span className="text-[#3D7252] font-mono text-xs" aria-hidden="true">
                            —
                          </span>
                          <span>{el}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8 mt-6 border-t border-[#E1E1E1] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        project: featuredProject,
                        imageIndex: activeThumbs[featuredProject.id] ?? 0,
                      })
                    }
                    className="px-4 py-2.5 text-sm font-semibold text-white bg-[#00471C] hover:bg-[#013A17] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Open Full Gallery ({featuredProject.images.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => onDiscussProject(featuredProject.name)}
                    className="px-4 py-2.5 text-sm font-medium text-[#00471C] hover:text-[#013A17] underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Enquire About Similar Work
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* ASYMMETRIC ARCHITECTURAL PROJECT GRID */}
        <div className="mt-14 grid md:grid-cols-12 gap-8 lg:gap-10">
          {remainingProjects.map((project, index) => {
            const currentImgIndex = activeThumbs[project.id] ?? 0;
            const currentImg = project.images[currentImgIndex] ?? project.images[0];
            // Vary column widths for editorial rhythm (wide Stone Staircase spans full 12 or 7 cols)
            const isWideBanner = project.id === 'stone-staircase' && activeCategory === 'All Projects';
            const colSpanClass = isWideBanner
              ? 'md:col-span-12'
              : index % 4 === 0
              ? 'md:col-span-7'
              : index % 4 === 1
              ? 'md:col-span-5'
              : index % 4 === 2
              ? 'md:col-span-5'
              : 'md:col-span-7';

            return (
              <article
                key={project.id}
                className={`${colSpanClass} bg-white border border-[#E1E1E1] rounded-lg overflow-hidden flex flex-col ${
                  isWideBanner ? 'lg:flex-row' : ''
                }`}
              >
                {/* Project Photography Frame */}
                <div
                  className={`relative bg-[#14241B] overflow-hidden ${
                    isWideBanner
                      ? 'lg:w-7/12 aspect-[16/9] lg:aspect-auto lg:min-h-[380px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({ project, imageIndex: currentImgIndex })
                    }
                    className="group relative w-full h-full block cursor-pointer text-left"
                    aria-label={`Open full-resolution gallery for ${project.name}`}
                  >
                    <OptimizedImage
                      srcSm={currentImg.sm}
                      sizes={
                        isWideBanner
                          ? '(max-width: 1024px) 100vw, 58vw'
                          : '(max-width: 768px) 100vw, 48vw'
                      }
                      alt={currentImg.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#0D1912]/80 rounded-md opacity-90 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {project.images.length}{' '}
                        {project.images.length === 1 ? 'Photo' : 'Photos'}
                      </span>
                    </span>
                  </button>
                </div>

                {/* Project Information & Multi-Angle Thumb Strip */}
                <div
                  className={`p-6 sm:p-7 flex flex-col justify-between flex-1 ${
                    isWideBanner ? 'lg:w-5/12 lg:p-9' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#5F6360] mb-2">
                      <span className="font-mono text-[#3D7252]">
                        {project.categoryLabel}
                      </span>
                      <span className="font-mono tabular-nums text-[#5F6360]">
                        {currentImgIndex + 1} / {project.images.length}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#080808] mb-3">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#5F6360] leading-relaxed mb-5">
                      {project.summary}
                    </p>
                    <p className="text-xs text-[#080808]/80 leading-relaxed mb-6">
                      {project.visibleElements.join('  ·  ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E1E1E1] flex items-center justify-between gap-4">
                    {project.images.length > 1 ? (
                      <div className="flex items-center gap-2">
                        {project.images.map((img, i) => (
                          <button
                            key={img.sm}
                            type="button"
                            onClick={() =>
                              setActiveThumbs((prev) => ({
                                ...prev,
                                [project.id]: i,
                              }))
                            }
                            className={`w-12 h-9 rounded overflow-hidden border-2 transition-all cursor-pointer ${
                              currentImgIndex === i
                                ? 'border-[#00471C]'
                                : 'border-transparent opacity-65 hover:opacity-100'
                            }`}
                            aria-label={`View photo ${i + 1} of ${project.name}`}
                          >
                            <OptimizedImage
                              srcSm={img.sm}
                              sizes="64px"
                              alt={img.alt}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <span className="text-xs text-[#5F6360]">Completed build</span>
                    )}

                    <button
                      type="button"
                      onClick={() => onDiscussProject(project.name)}
                      className="text-xs sm:text-sm font-semibold text-[#00471C] hover:text-[#3D7252] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Discuss Similar →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* FULL-RESOLUTION IMAGE LIGHTBOX (Loads _lg.webp strictly on demand) */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.project.name} photo viewer`}
          className="fixed inset-0 z-50 bg-[#080808]/95 flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          {/* Top Bar */}
          <div
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="text-xs font-mono text-[#FCB614]">
                {lightbox.project.categoryLabel}
              </p>
              <h3 className="text-lg sm:text-xl font-semibold">
                {lightbox.project.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close photo viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Full-Resolution Image */}
          <div
            className="relative max-w-6xl w-full mx-auto flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {lightbox.project.images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          imageIndex:
                            (prev.imageIndex - 1 + prev.project.images.length) %
                            prev.project.images.length,
                        }
                      : null
                  )
                }
                className="absolute left-0 sm:left-2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-md bg-black/65 hover:bg-[#00471C] text-white transition-colors cursor-pointer"
                aria-label="Previous project photograph"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={lightbox.project.images[lightbox.imageIndex].lg}
              alt={lightbox.project.images[lightbox.imageIndex].alt}
              referrerPolicy="no-referrer"
              className="max-h-[72vh] max-w-full object-contain rounded-md"
            />

            {lightbox.project.images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          imageIndex:
                            (prev.imageIndex + 1) % prev.project.images.length,
                        }
                      : null
                  )
                }
                className="absolute right-0 sm:right-2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-md bg-black/65 hover:bg-[#00471C] text-white transition-colors cursor-pointer"
                aria-label="Next project photograph"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Caption & Counter */}
          <div
            className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white/90 text-sm border-t border-white/15 pt-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p>{lightbox.project.images[lightbox.imageIndex].caption}</p>
            <span className="font-mono text-xs tabular-nums text-[#B7C9BE] shrink-0">
              Image {lightbox.imageIndex + 1} of {lightbox.project.images.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
};

import { ArrowUpRight } from "lucide-react";
import { BreadcrumbBar, type BreadcrumbItem } from "./Breadcrumbs";
import { Reveal } from "./Animations";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { getAssetUrl } from "../../lib/assets";

export type PageHeroProps = {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumbs?: BreadcrumbItem[];
  image: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  gradient?: string;
  icon?: ReactNode;
  imagePosition?: string;
  contentMaxWidth?: string;
  split?: boolean;
  splitOnMobile?: boolean;
  children?: ReactNode;
};

export function PageHero({
  badge,
  title,
  subtitle,
  breadcrumbs,
  image,
  ctaText = "Talk to Our Experts",
  ctaHref = "/contact",
  secondaryCtaText,
  secondaryCtaHref,
  gradient = "from-[oklch(0.14_0.06_265)] to-[oklch(0.22_0.09_265)]",
  imagePosition,
  contentMaxWidth,
  split = false,
  children,
}: PageHeroProps) {
  return (
    <>
      {/* ═══════════════════ TCS-STYLE FIXED HERO BANNER ═══════════════════ */}
      {split ? (
        /* Split Hero Layout (Left: Text, Right: Framed Image) */
        <section className="tcs-sticky-hero sticky top-0 z-0 min-h-[480px] sm:min-h-[520px] lg:min-h-[580px] max-h-[700px] flex items-center overflow-hidden bg-gradient-to-b from-[#060a16] via-[#091024] to-[#0b132b] text-white pt-20 lg:pt-24 pb-12 sm:pb-16 w-full">
          {/* Ambient Lighting & Glows */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-red/10 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/80 via-black/40 to-transparent z-[5] pointer-events-none" />
          <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-15 mix-blend-multiply pointer-events-none`} />

          <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Mobile Image (Rendered on top on mobile screens) */}
              {image && (
                <div className="lg:hidden w-full">
                  <Reveal>
                    <div className="relative rounded-lg overflow-hidden shadow-md border border-white/15 aspect-[16/10] bg-black/60">
                      <img
                        src={getAssetUrl(image)}
                        alt={title}
                        loading="eager"
                        decoding="async"
                        className={`w-full h-full object-cover ${imagePosition || "object-[center_20%]"}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </Reveal>
                </div>
              )}

              {/* Text Column */}
              <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-start">
                <Reveal>
                  <div className="flex flex-col items-start">
                    {badge && (
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 mb-3 sm:mb-4 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                        {badge}
                      </div>
                    )}
                    <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3 sm:mb-5 leading-[1.15] break-words">
                      {title}
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg text-white/85 leading-relaxed mb-6 sm:mb-8 max-w-xl">
                      {subtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                      {ctaHref?.startsWith("#") ? (
                        <a
                          href={ctaHref}
                          className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-brand-red hover:bg-brand-red-dark px-6 sm:px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-red/25 hover:shadow-brand-red/40 transition-all w-full sm:w-auto"
                        >
                          {ctaText} <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ) : (
                        <Link
                          to={((ctaHref === "/contact" || !ctaHref) ? "/contact" : ctaHref) as any}
                          hash={(ctaHref === "/contact" || !ctaHref) ? "form" : undefined}
                          className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-brand-red hover:bg-brand-red-dark px-6 sm:px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-red/25 hover:shadow-brand-red/40 transition-all w-full sm:w-auto"
                        >
                          {ctaText} <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      )}
                      {secondaryCtaText && (
                        secondaryCtaHref?.startsWith("#") ? (
                          <a
                            href={secondaryCtaHref}
                            className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 hover:border-white/40 px-6 sm:px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all w-full sm:w-auto"
                          >
                            {secondaryCtaText}
                          </a>
                        ) : (
                          <Link
                            to={(secondaryCtaHref === "/contact" ? "/contact" : (secondaryCtaHref || "/services")) as any}
                            hash={secondaryCtaHref === "/contact" ? "form" : undefined}
                            className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 hover:border-white/40 px-6 sm:px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all w-full sm:w-auto"
                          >
                            {secondaryCtaText}
                          </Link>
                        )
                      )}
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Desktop Framed Image Column */}
              {image && (
                <div className="hidden lg:block lg:col-span-5 xl:col-span-6">
                  <Reveal delay={0.15}>
                    <div className="relative rounded-lg overflow-hidden shadow-lg border border-white/15 aspect-[16/10] bg-black/60 group">
                      <img
                        src={getAssetUrl(image)}
                        alt={title}
                        loading="eager"
                        decoding="async"
                        className={`w-full h-full object-cover ${imagePosition || "object-[center_20%]"} group-hover:scale-105 transition-transform duration-500 ease-out`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </Reveal>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : (
        /* Full-Bleed Standard Hero Banner (TCS / Wipro Aesthetic) */
        <section className="tcs-sticky-hero sticky top-0 z-0 w-full overflow-hidden bg-slate-950 flex flex-col justify-end min-h-[480px] sm:min-h-[520px] lg:min-h-[580px] max-h-[700px] pt-20 lg:pt-24 pb-12 sm:pb-16">
          {/* Full-Bleed Background Image - Crisp, vivid, and clearly visible */}
          {image && (
            <div className="absolute inset-0 z-0">
              <img
                src={getAssetUrl(image)}
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover ${imagePosition || "object-center"} opacity-95`}
              />
            </div>
          )}

          {/* Subtle top scrim for navbar contrast */}
          <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-black/60 via-black/25 to-transparent z-[5] pointer-events-none" />

          {/* Directional scrim: darker on the left for text readability, clear on the right to showcase the image */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 sm:via-black/45 to-transparent z-[6] pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/25 to-transparent z-[6] pointer-events-none" />

          {/* Banner Content Container */}
          <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className={`flex flex-col items-start ${contentMaxWidth || "max-w-4xl"}`}>
                {badge && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 mb-3 sm:mb-4 shadow-xs backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                    {badge}
                  </div>
                )}
                <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-3 sm:mb-5 leading-[1.12] break-words">
                  {title}
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-white/85 leading-relaxed mb-6 sm:mb-8 max-w-2xl">
                  {subtitle}
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                  {ctaHref?.startsWith("#") ? (
                    <a
                      href={ctaHref}
                      className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-brand-red hover:bg-brand-red-dark px-6 sm:px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-red/25 hover:shadow-brand-red/40 transition-all w-full sm:w-auto"
                    >
                      {ctaText} <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <Link
                      to={((ctaHref === "/contact" || !ctaHref) ? "/contact" : ctaHref) as any}
                      hash={(ctaHref === "/contact" || !ctaHref) ? "form" : undefined}
                      className="group inline-flex items-center justify-center gap-2.5 rounded-md bg-brand-red hover:bg-brand-red-dark px-6 sm:px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-red/25 hover:shadow-brand-red/40 transition-all w-full sm:w-auto"
                    >
                      {ctaText} <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  )}
                  {secondaryCtaText && (
                    secondaryCtaHref?.startsWith("#") ? (
                      <a
                        href={secondaryCtaHref}
                        className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 hover:border-white/40 px-6 sm:px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all w-full sm:w-auto"
                      >
                        {secondaryCtaText}
                      </a>
                    ) : (
                      <Link
                        to={(secondaryCtaHref === "/contact" ? "/contact" : (secondaryCtaHref || "/services")) as any}
                        hash={secondaryCtaHref === "/contact" ? "form" : undefined}
                        className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 hover:bg-white/20 hover:border-white/40 px-6 sm:px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all w-full sm:w-auto"
                      >
                        {secondaryCtaText}
                      </Link>
                    )
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ═══════════════════ TCS CURTAIN SHEET TOP (With Unified Breadcrumbs) ═══════════════════ */}
      {/* Slides UP over the sticky hero section when the user scrolls */}
      <div className="tcs-curtain-sheet relative z-10 bg-background shadow-[0_-25px_60px_rgba(0,0,0,0.35)] border-t border-border/80 w-full">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <BreadcrumbBar items={breadcrumbs} />
        )}
        {children}
      </div>
    </>
  );
}

export function PageContentWrapper({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`tcs-curtain-sheet relative z-10 bg-background shadow-[0_-25px_60px_rgba(0,0,0,0.35)] border-t border-border/80 w-full ${className}`}
    >
      {children}
    </div>
  );
}

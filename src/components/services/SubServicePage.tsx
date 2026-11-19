import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ArrowRight,
  Award,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import { SubServiceData, SHOW_SECONDARY_CTA } from "../../data/servicesData";
import { Reveal } from "../ui/Animations";
import { PageHero } from "../ui/PageHero";
import { HomeContactForm } from "../ui/HomeContactForm";

interface SubServicePageProps {
  data: SubServiceData;
}

export function SubServicePageView({ data }: SubServicePageProps) {
  const [isOverviewExpanded, setIsOverviewExpanded] = useState(false);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [showAllProcess, setShowAllProcess] = useState(false);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      {/* ═══════════════════ FIXED CURTAIN HERO BANNER ═══════════════════ */}
      <PageHero
        badge={data.badge}
        title={data.title}
        subtitle={data.desc}
        ctaText={data.primaryCtaText || "Talk to Our Experts"}
        ctaHref={data.primaryCtaHref || "#consultation"}
        secondaryCtaText={SHOW_SECONDARY_CTA ? data.secondaryCtaText : undefined}
        secondaryCtaHref={data.secondaryCtaHref}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: data.category, href: `/services/${data.categorySlug}` },
          { label: data.title },
        ]}
        image={data.image || "/SAP_Implementation_Banner.png"}
      />

      {/* ═══════════════════ SUB-SERVICE SECTIONS CONTAINER ═══════════════════ */}
      <div className="relative z-10 bg-background w-full">
        {/* ═══════════════════ SECTION 1: OVERVIEW & CORE CAPABILITIES ═══════════════════ */}
        <section className="relative bg-background py-12 sm:py-16 lg:py-20 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold">
                  {data.featuresTitle || "Core Capabilities"}
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight text-foreground">
                  Enterprise Capability &amp; Execution Scope
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p
                  className={`text-xs sm:text-sm text-muted-foreground leading-relaxed ${
                    isOverviewExpanded ? "" : "line-clamp-3 sm:line-clamp-none"
                  }`}
                >
                  {data.overview}
                </p>
                {data.overview && data.overview.length > 160 && (
                  <button
                    type="button"
                    onClick={() => setIsOverviewExpanded(!isOverviewExpanded)}
                    className="sm:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark mt-2 py-1 transition-colors cursor-pointer"
                    aria-expanded={isOverviewExpanded}
                  >
                    <span>{isOverviewExpanded ? "Show less" : "Read full overview"}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOverviewExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </Reveal>

              {/* Capabilities Grid */}
              <div className="grid sm:grid-cols-2 gap-3.5 pt-4">
                {data.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className={idx >= 3 && !showAllFeatures ? "hidden sm:block" : "block"}
                  >
                    <Reveal delay={idx * 0.04}>
                      <div className="p-4 sm:p-5 rounded-lg border border-border/70 bg-card hover:border-slate-400 dark:hover:border-slate-600 transition-all h-full shadow-xs">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0" />
                          <h3 className="font-semibold text-foreground text-sm">
                            {feat.title}
                          </h3>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>
                    </Reveal>
                  </div>
                ))}
              </div>

              {data.features.length > 3 && (
                <div className="sm:hidden pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllFeatures(!showAllFeatures)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark py-1.5 px-3 rounded-md border border-brand-red/30 bg-brand-red/5 cursor-pointer"
                    aria-expanded={showAllFeatures}
                  >
                    <span>
                      {showAllFeatures
                        ? "Show fewer capabilities"
                        : `+ View ${data.features.length - 3} more capabilities`}
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        showAllFeatures ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>

            {/* Right Sticky Value Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal delay={0.15}>
                <div className="rounded-xl border border-border/80 bg-card p-6 space-y-5 shadow-xs">
                  <div className="flex items-center gap-2.5 pb-4 border-b border-border/70">
                    <div className="h-8 w-8 rounded-md bg-muted text-brand-red flex items-center justify-center shrink-0">
                      <Award className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-mono tracking-wider text-muted-foreground">
                        Value Proposition
                      </div>
                      <h3 className="text-base font-bold text-foreground">
                        {data.benefitsTitle || `Why Acceleron for ${data.title}?`}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    {data.benefits.map((ben, idx) => (
                      <div
                        key={idx}
                        className="border-b border-border/50 pb-3 last:border-0 last:pb-0"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <div className="font-semibold text-xs sm:text-sm text-foreground">
                            {ben.title}
                          </div>
                          <span className="inline-flex items-center rounded-sm border border-border bg-muted px-2 py-0.5 text-[11px] font-mono font-semibold text-brand-red shrink-0 whitespace-nowrap">
                            {ben.metric || "SLA"}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {ben.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-border/70">
                    <a
                      href="#consultation"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors w-full"
                    >
                      <span>Consult with Practice Lead</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ SECTION 2: IMPLEMENTATION & DELIVERY SCOPE ═══════════════════ */}
      {data.deliveryScope && data.deliveryScope.length > 0 && (
        <section className="relative bg-muted/20 py-12 sm:py-16 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Execution Scope
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                  {data.deliveryScopeTitle ? (
                    <span>{data.deliveryScopeTitle}</span>
                  ) : (
                    "Service Delivery Scope & Architecture"
                  )}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Structured deliverables covering design, integration, data governance, and steady-state operations.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-4.5 max-w-6xl mx-auto">
              {data.deliveryScope.map((scope, idx) => (
                <Reveal key={idx} delay={idx * 0.05}>
                  <div className="relative rounded-lg border border-border/70 bg-card p-5 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between overflow-hidden group">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono font-medium text-brand-red">
                          DELIVERABLE 0{idx + 1}
                        </span>
                        <span className="text-[10px] font-mono text-muted-foreground/60 uppercase">
                          Standard
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1.5 group-hover:text-brand-red transition-colors">
                        {scope.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {scope.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-border/60 flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-red" />
                      <span>SLA Governed Deliverable</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════ SECTION 3: DELIVERY PROCESS / METHODOLOGY ═══════════════════ */}
      {data.process && data.process.length > 0 && (
        <section className="relative bg-background py-14 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Delivery Lifecycle
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                  {data.processTitle ? (
                    <span>{data.processTitle}</span>
                  ) : (
                    "Structured Delivery Framework"
                  )}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Low-risk, phased execution aligned with global enterprise delivery frameworks.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-4.5">
              {data.process.map((step, idx) => (
                <div
                  key={idx}
                  className={idx >= 3 && !showAllProcess ? "hidden sm:block h-full" : "block h-full"}
                >
                  <Reveal delay={idx * 0.05} className="h-full">
                    <div className="group relative rounded-lg border border-border/70 bg-card p-4.5 sm:p-5 flex flex-col justify-between h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-mono font-bold text-brand-red px-2 py-0.5 rounded-sm bg-muted border border-border">
                            PHASE {step.step}
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1.5 group-hover:text-brand-red transition-colors">
                          {step.title}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {step.desc}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                        <span>Milestone Phase 0{idx + 1}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 text-brand-red" />
                      </div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>

            {data.process.length > 3 && (
              <div className="sm:hidden pt-4 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllProcess(!showAllProcess)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark py-1.5 px-3 rounded-md border border-brand-red/30 bg-brand-red/5 cursor-pointer"
                  aria-expanded={showAllProcess}
                >
                  <span>
                    {showAllProcess
                      ? "Show fewer phases"
                      : `+ View ${data.process.length - 3} more phases`}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showAllProcess ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ═══════════════════ SECTION 4: RECOMMENDED CTA BANNER ═══════════════════ */}
      {data.ctaBanner && (
        <section className="relative py-12 sm:py-16 bg-muted/30 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center relative z-10">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red mb-3">
                Recommended Advisory
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2.5">
                {data.ctaBanner.headline}
              </h2>
              {data.ctaBanner.subheadline && (
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto mb-6 leading-relaxed">
                  {data.ctaBanner.subheadline}
                </p>
              )}
              <div className="flex justify-center">
                <a
                  href={data.ctaBanner.actionHref || "#consultation"}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-7 py-3 text-sm font-semibold text-white shadow-xs transition-colors"
                >
                  {data.ctaBanner.actionText} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ═══════════════════ SECTION 5: EXECUTIVE CONSULTATION & CONTACT ═══════════════════ */}
      <section
        id="consultation"
        className="relative py-14 sm:py-20 bg-background border-b border-border text-foreground"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Practice Info */}
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold">
                  Initiate Engagement
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
                  Accelerate Your {data.title} Journey
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Connect with our senior solution architects for a tailored technical roadmap, architectural evaluation, and timeline estimate.
                </p>
              </Reveal>

              <div className="pt-2 space-y-3.5">
                <div className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-brand-red shrink-0" />
                  <span>Acceleron Solutions • Enterprise {data.category} Practice</span>
                </div>

                <div className="flex items-start gap-3 text-xs text-muted-foreground">
                  <div className="grid h-8 w-8 place-items-center rounded-md bg-muted text-brand-red shrink-0 mt-0.5">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-xs">Direct Support Lines</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <a href="tel:03335346222" className="hover:text-brand-red transition-colors">
                        033 3534 6222
                      </a>
                      <span>/</span>
                      <a href="tel:03366442000" className="hover:text-brand-red transition-colors">
                        033 6644 2000
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-muted-foreground">
                  <div className="grid h-8 w-8 place-items-center rounded-md bg-muted text-brand-red shrink-0 mt-0.5">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-xs">Practice Lead Inquiries</div>
                    <div className="mt-0.5">
                      <a
                        href="mailto:enquiry@acceleronsolutions.io"
                        className="hover:text-brand-red transition-colors"
                      >
                        enquiry@acceleronsolutions.io
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-muted-foreground">
                  <div className="grid h-8 w-8 place-items-center rounded-md bg-muted text-brand-red shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-xs">Global CoE &amp; Delivery Hubs</div>
                    <div className="mt-0.5">Kolkata STPI IT Park (Sector V) &amp; Delhi NCR (KG Marg)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Form Container */}
            <div className="lg:col-span-6 flex lg:justify-end">
              <Reveal delay={0.15} className="w-full max-w-[500px]">
                <div className="rounded-xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs">
                  <div className="pb-3 mb-4 border-b border-border/60">
                    <h3 className="text-base font-semibold tracking-tight text-foreground">
                      Request Technical Consultation
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Submit your project parameters and an architect will reach out within 1 business day.
                    </p>
                  </div>
                  <HomeContactForm defaultInterest={data.title} />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      </div>
    </main>
  );
}

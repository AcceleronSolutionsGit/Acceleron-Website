import { Link } from "@tanstack/react-router";
import { type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Award,
  Layers,
  Building2,
  Mail,
  Phone,
  Clock,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Reveal } from "../ui/Animations";
import { PageHero } from "../ui/PageHero";
import { ProcessFlow } from "../ui/ProductShowcase";

export interface ProductCapability {
  title: string;
  desc: string;
  icon: any;
  metric?: string;
}

export interface ProductBenefit {
  title: string;
  metric: string;
  desc: string;
}

export interface ProductWorkflowStep {
  step: string;
  title: string;
  desc: string;
}

export interface ProductHighlight {
  title: string;
  desc: string;
  icon?: any;
}

export interface RelatedProductItem {
  name: string;
  badge: string;
  desc: string;
  href: string;
}

export interface ProductDetailData {
  badge: string;
  title: string;
  subtitle: string;
  categoryTitle: string;
  categoryHref: string;
  productName: string;
  heroImage: string;

  // Overview section
  overviewBadge?: string;
  overviewTitle: string;
  overviewDesc: string;
  highlights?: ProductHighlight[];

  // At a glance box (right side of overview)
  atAGlance: {
    badge?: string;
    title: string;
    bullets: string[];
    ctaText?: string;
    ctaHref?: string;
  };

  // Primary Capabilities
  capabilitiesBadge?: string;
  capabilitiesTitle: string;
  capabilitiesDesc: string;
  capabilities: ProductCapability[];

  // Optional Secondary Capabilities (e.g. for Vanijya retail commerce or extra module deep-dive)
  secondaryCapabilities?: {
    badge?: string;
    title: string;
    desc: string;
    items: ProductCapability[];
  };

  // Workflow steps
  workflowBadge?: string;
  workflowTitle: string;
  workflowDesc: string;
  workflowSteps: ProductWorkflowStep[];

  // Business benefits
  benefitsBadge?: string;
  benefitsTitle: string;
  benefitsDesc: string;
  benefits: ProductBenefit[];

  // Related products / Category sibling links
  relatedProducts?: RelatedProductItem[];
}

interface ProductDetailTemplateProps {
  data: ProductDetailData;
}

export function ProductDetailTemplate({ data }: ProductDetailTemplateProps) {
  return (
    <main className="relative min-h-screen bg-background">
      {/* SECTION 1: STATIONARY HERO */}
      <PageHero
        badge={data.badge}
        title={data.title}
        subtitle={data.subtitle}
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: data.categoryTitle, href: data.categoryHref },
          { label: data.productName },
        ]}
        image={data.heroImage}
        ctaText="Schedule a Live Demo"
        ctaHref="/contact"
        secondaryCtaText="Explore Capabilities"
        secondaryCtaHref="#capabilities"
      />

      {/* CURTAIN REVEAL WRAPPER */}
      <div className="relative z-10 bg-background w-full">
        {/* SECTION 2: OVERVIEW & AT-A-GLANCE */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-20 border-b border-border">
          <div className="grid lg:grid-cols-12 gap-12 sm:gap-16 items-start">
            {/* Left Column: Overview & Highlights */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red">
                  {data.overviewBadge || "Operational Framework"}
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tight">
                  {data.overviewTitle}
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  {data.overviewDesc}
                </p>
              </Reveal>

              {data.highlights && data.highlights.length > 0 && (
                <Reveal delay={0.16}>
                  <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {data.highlights.map((hl, hIdx) => {
                      const IconComp = hl.icon || CheckCircle2;
                      return (
                        <div
                          key={hIdx}
                          className="rounded-md border border-border bg-card p-4 shadow-xs flex items-center gap-3.5"
                        >
                          <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center shrink-0">
                            <IconComp className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-foreground">{hl.title}</div>
                            <div className="text-xs text-muted-foreground mt-0.5">{hl.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Reveal>
              )}
            </div>

            {/* Right Column: At A Glance Panel */}
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="rounded-md border border-border bg-card p-7 sm:p-8 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-red mb-2">
                    {data.atAGlance.badge || `${data.productName} At A Glance`}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-6">
                    {data.atAGlance.title}
                  </h3>

                  <ul className="space-y-4 mb-8">
                    {data.atAGlance.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground/85 leading-relaxed">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={(data.atAGlance.ctaHref || "/contact") as any}
                    className="w-full btn btn-primary btn-md justify-center"
                  >
                    <span>{data.atAGlance.ctaText || "Request Technical Consultation"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SECTION 3: CORE CAPABILITIES & FUNCTIONAL MODULES */}
        <section id="capabilities" className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-20">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                {data.capabilitiesBadge || "Capabilities & Modules"}
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight tracking-tight">
                {data.capabilitiesTitle}
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                {data.capabilitiesDesc}
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {data.capabilities.map((cap, idx) => (
              <Reveal key={cap.title} delay={idx * 0.08}>
                <div className="rounded-md border border-border bg-card p-6 sm:p-7 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center">
                        <cap.icon className="h-5 w-5" />
                      </div>
                      {cap.metric && (
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground bg-muted px-2.5 py-0.5 rounded-sm border border-border">
                          {cap.metric}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2.5">
                      {cap.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-medium text-brand-red">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Enterprise Module</span>
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground/60">
                      Standard SLA
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* OPTIONAL SECTION 3.5: SECONDARY CAPABILITIES (e.g. for Retail/B2B Extensions) */}
        {data.secondaryCapabilities && (
          <section className="container mx-auto px-4 sm:px-6 max-w-7xl pb-16 sm:pb-20">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                  {data.secondaryCapabilities.badge || "Extended Capabilities"}
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight tracking-tight">
                  {data.secondaryCapabilities.title}
                </h2>
                <p className="text-muted-foreground text-base sm:text-lg">
                  {data.secondaryCapabilities.desc}
                </p>
              </div>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-6">
              {data.secondaryCapabilities.items.map((secCap, sIdx) => (
                <Reveal key={secCap.title} delay={sIdx * 0.08}>
                  <div className="rounded-md border border-border bg-card p-6 sm:p-7 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center">
                          <secCap.icon className="h-5 w-5" />
                        </div>
                        {secCap.metric && (
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground bg-muted px-2.5 py-0.5 rounded-sm border border-border">
                            {secCap.metric}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2.5">
                        {secCap.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {secCap.desc}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 font-medium text-brand-red">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Extended Module</span>
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground/60">
                        Plug &amp; Play
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 4: OPERATIONAL WORKFLOW & PROCESS (NO WAVEDIVIDER / NO SECTION-DARK) */}
        <section className="bg-muted/30 border-y border-border py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                  {data.workflowBadge || "Operational Process"}
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight tracking-tight">
                  {data.workflowTitle}
                </h2>
                <p className="text-muted-foreground text-base sm:text-lg">
                  {data.workflowDesc}
                </p>
              </div>
            </Reveal>

            <ProcessFlow accentColor="#E31837" steps={data.workflowSteps} />
          </div>
        </section>

        {/* SECTION 5: DELIVERED VALUE & MEASURABLE IMPACT */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-20">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                {data.benefitsBadge || "Delivered Value"}
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight tracking-tight">
                {data.benefitsTitle}
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                {data.benefitsDesc}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.benefits.map((ben, idx) => (
              <Reveal key={ben.title} delay={idx * 0.08}>
                <div className="rounded-md border border-border bg-card p-6 text-center h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex flex-col justify-between">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-brand-red tracking-tight mb-2">
                      {ben.metric}
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-2">
                      {ben.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {ben.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SECTION 6: SIBLING PRODUCTS IN CATEGORY (IF PROVIDED) */}
        {data.relatedProducts && data.relatedProducts.length > 0 && (
          <section className="bg-muted/20 border-t border-border py-16">
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    Related {data.categoryTitle}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    Complementary Platforms in this Category
                  </h3>
                </div>
                <Link
                  to={data.categoryHref as any}
                  className="text-xs font-bold text-brand-red hover:underline transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Explore Full {data.categoryTitle} Hub</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {data.relatedProducts.map((rel) => (
                  <Link
                    key={rel.name}
                    to={rel.href as any}
                    className="group rounded-md border border-border bg-card p-6 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground bg-muted px-2.5 py-0.5 rounded-sm border border-border inline-block mb-3">
                        {rel.badge}
                      </div>
                      <h4 className="text-lg font-bold text-foreground group-hover:text-brand-red transition-colors mb-2">
                        {rel.name}
                      </h4>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                        {rel.desc}
                      </p>
                    </div>
                    <div className="flex items-center text-xs font-bold text-brand-red group-hover:translate-x-1 transition-transform">
                      <span>Explore Platform</span>
                      <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 7: EXECUTIVE CONSULTATION PANEL (TCS STYLE) */}
        <section className="border-t border-border py-16 sm:py-20 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
            <Reveal>
              <div className="rounded-md border border-border bg-card p-8 sm:p-12 shadow-xs">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-4">
                  Enterprise Solution Advisory
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
                  Deploy Acceleron's {data.productName} Across Your Enterprise
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
                  Consult with our solution architects for an end-to-end technical discovery, ERP compatibility assessment, and live proof-of-value demonstration tailored to your operating environment.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto btn btn-primary btn-md inline-flex items-center justify-center gap-2"
                  >
                    <span>Schedule Solution Discovery</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={data.categoryHref as any}
                    className="w-full sm:w-auto btn btn-outline btn-md inline-flex items-center justify-center gap-2"
                  >
                    <span>Explore {data.categoryTitle}</span>
                  </Link>
                </div>

                <div className="pt-6 border-t border-border flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-brand-red" />
                    <a
                      href="mailto:enquiry@acceleronsolutions.io"
                      className="hover:text-foreground transition-colors font-medium"
                    >
                      enquiry@acceleronsolutions.io
                    </a>
                  </div>
                  <div className="hidden sm:block text-border">•</div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-brand-red" />
                    <a
                      href="tel:03335346222"
                      className="hover:text-foreground transition-colors font-medium"
                    >
                      033 3534 6222 / 033 6644 2000
                    </a>
                  </div>
                  <div className="hidden sm:block text-border">•</div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-brand-red" />
                    <span>Response within 1 business day</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </main>
  );
}

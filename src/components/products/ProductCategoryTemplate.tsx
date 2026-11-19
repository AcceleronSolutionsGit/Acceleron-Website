import { Link } from "@tanstack/react-router";
import { type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Award,
  Layers,
  Building2,
  ChevronRight,
  ArrowLeft,
  Mail,
  Phone,
  Clock,
  Sparkles,
} from "lucide-react";
import { Reveal } from "../ui/Animations";
import { PageHero } from "../ui/PageHero";
import { ProductCardIcon } from "./ProductIcon";

export interface CategorySubProduct {
  name: string;
  badge: string;
  desc: string;
  href: string;
  icon: any;
  iconImage?: string;
  gradient: string;
  features?: string[];
}

export interface CategoryPillar {
  title: string;
  desc: string;
  icon: any;
}

export interface CategorySector {
  title: string;
  desc: string;
  icon?: any;
}

export interface ProductCategoryData {
  slug: string;
  categoryTitle: string;
  pageTitle: string;
  subtitle: string;
  badge: string;
  overview: string;
  heroImage: string;
  icon: any;
  gradient: string;
  products: CategorySubProduct[];
  pillars: CategoryPillar[];
  sectors: CategorySector[];
  whyPartner: string[];
}

interface ProductCategoryTemplateProps {
  data: ProductCategoryData;
}

export function ProductCategoryTemplate({ data }: ProductCategoryTemplateProps) {
  const OTHER_CATEGORIES = [
    {
      title: "Industrial Solutions",
      desc: "Plant maintenance, inplant logistics, QMS, tyre telematics & CWMS.",
      href: "/products/industrial-solutions",
      slug: "industrial-solutions",
    },
    {
      title: "People Solutions",
      desc: "Workforce scheduling, Suraksha safety, attendance & appraisals.",
      href: "/products/people-solutions",
      slug: "people-solutions",
    },
    {
      title: "CX Solutions",
      desc: "Field service, Vanijya billing, loyalty, warranty & sales CRM.",
      href: "/products/cx-solutions",
      slug: "cx-solutions",
    },
    {
      title: "Office Digitization",
      desc: "Approvals, multi-bank treasury, AccelEdge AI, EDMS & supplier portal.",
      href: "/products/office-digitization",
      slug: "office-digitization",
    },
  ].filter((c) => c.slug !== data.slug);

  return (
    <main className="relative min-h-screen bg-background">
      {/* SECTION 1: STATIONARY HERO */}
      <PageHero
        badge={data.badge}
        title={data.pageTitle}
        subtitle={data.subtitle}
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: data.categoryTitle },
        ]}
        image={data.heroImage}
        ctaText="Explore Sub-Solutions"
        ctaHref="#sub-solutions"
        secondaryCtaText="Consult Practice Architects"
        secondaryCtaHref="/contact"
      />

      {/* CURTAIN REVEAL WRAPPER */}
      <div className="relative z-10 bg-background w-full">
        {/* SECTION 2: CATEGORY OVERVIEW & INSTITUTIONAL METRICS */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-20 border-b border-border">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red">
                Executive Overview
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tight">
                An Integrated Approach to {data.categoryTitle}
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                {data.overview}
              </p>
            </div>
          </Reveal>

          {/* Quick Category Metric Chips */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mt-12">
            <Reveal delay={0.1}>
              <div className="rounded-md border border-border bg-card p-5 text-center shadow-xs">
                <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  {data.products.length}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-1">
                  Dedicated Systems
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="rounded-md border border-border bg-card p-5 text-center shadow-xs">
                <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  100%
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-1">
                  ERP &amp; Cloud Ready
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-md border border-border bg-card p-5 text-center shadow-xs">
                <div className="text-2xl sm:text-3xl font-extrabold text-brand-red tracking-tight">
                  80+ Yrs
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-1">
                  Gainwell Pedigree
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="rounded-md border border-border bg-card p-5 text-center shadow-xs">
                <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  Rapid
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-1">
                  Deployment Sprints
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 3: CORE SOLUTIONS & SUB-PAGES */}
        <section id="sub-solutions" className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-20">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div className="max-w-3xl space-y-3">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red">
                  Core Platforms &amp; Architecture
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tight">
                  Specialized Digital Platforms
                </h2>
                <p className="text-muted-foreground text-base sm:text-lg">
                  Explore dedicated functional deep-dives, architectural workflows, and implementation scopes for each platform.
                </p>
              </div>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider bg-muted px-3.5 py-1.5 rounded-md border border-border shrink-0 self-start md:self-auto">
                {data.products.length} Purpose-Built Solutions
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.products.map((prod, pIdx) => (
              <Reveal key={prod.name} delay={pIdx * 0.06} className="h-full">
                <div className="group rounded-md border border-border bg-card p-6 sm:p-7 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <ProductCardIcon
                        href={prod.href}
                        name={prod.name}
                        FallbackIcon={prod.icon}
                        gradient={prod.gradient}
                        iconImage={prod.iconImage}
                      />
                      <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground bg-muted px-2.5 py-0.5 rounded-sm border border-border truncate">
                        {prod.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-brand-red transition-colors">
                      <Link to={prod.href as any}>{prod.name}</Link>
                    </h3>

                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      {prod.desc}
                    </p>

                    {prod.features && prod.features.length > 0 && (
                      <div className="space-y-2.5 pt-4 border-t border-border mb-6">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                          Key Capabilities
                        </div>
                        {prod.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2.5 text-xs text-foreground/85">
                            <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <Link
                      to={prod.href as any}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-brand-red hover:underline transition-colors"
                    >
                      <span>Explore Solution &amp; Demo</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <span className="text-[11px] font-semibold text-muted-foreground/60">
                      Acceleron IP
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SECTION 4: ARCHITECTURAL FOUNDATION & PILLARS */}
        <section className="bg-muted/30 border-y border-border py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                  Architectural Foundation
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight tracking-tight">
                  Core Pillars of Our Ecosystem
                </h2>
                <p className="text-muted-foreground text-base sm:text-lg">
                  Engineered for maximum operational reliability, real-time cross-functional visibility, and rapid time-to-value.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {data.pillars.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 0.08}>
                  <div className="rounded-md border border-border bg-card p-6 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors h-full flex flex-col justify-between">
                    <div>
                      <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center mb-5">
                        <pillar.icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-2.5">
                        {pillar.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: KEY INDUSTRY SECTORS WE SERVE & STRATEGIC ADVANTAGE */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-20">
          <div className="grid lg:grid-cols-12 gap-12 sm:gap-16 items-start">
            {/* Left Column: Key Industry Sectors */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div>
                  <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                    Sector Application
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4 tracking-tight">
                    Key Industry Sectors We Serve
                  </h2>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    Tailored platforms engineered to withstand the operational complexities of heavy industrial, commercial, and enterprise domains.
                  </p>
                </div>
              </Reveal>

              <div className="space-y-3">
                {data.sectors.map((sec, sIdx) => (
                  <Reveal key={sec.title} delay={sIdx * 0.06}>
                    <div className="rounded-md border border-border bg-card p-5 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex items-start gap-4">
                      <div className="h-9 w-9 rounded-md bg-muted text-brand-red flex items-center justify-center shrink-0 mt-0.5">
                        <Building2 className="h-4 w-4" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-foreground mb-1">
                          {sec.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {sec.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right Column: Why Partner with Acceleron */}
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="rounded-md border border-border bg-card p-7 sm:p-8 shadow-xs">
                  <div className="flex items-center gap-3 mb-6">
                    <Award className="h-7 w-7 text-brand-red" />
                    <h3 className="text-2xl font-bold text-foreground">
                      Why Partner with Acceleron?
                    </h3>
                  </div>

                  <div className="space-y-4 mb-8">
                    {data.whyPartner.map((reason, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground/85 leading-relaxed">
                          {reason}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="w-full btn btn-primary btn-md justify-center"
                  >
                    <span>Request Solution Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SECTION 6: EXPLORE OTHER PRODUCT HUBS */}
        <section className="bg-muted/20 border-t border-border py-16">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  Portfolio Navigation
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                  Explore Other Product Solution Hubs
                </h3>
              </div>
              <Link
                to="/products"
                className="text-xs font-bold text-brand-red hover:underline transition-colors inline-flex items-center gap-1.5"
              >
                <span>View All 20 Solutions Matrix</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {OTHER_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={cat.href as any}
                  className="group rounded-md border border-border bg-card p-6 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-lg font-bold text-foreground group-hover:text-brand-red transition-colors mb-2">
                      {cat.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                      {cat.desc}
                    </p>
                  </div>
                  <div className="flex items-center text-xs font-bold text-brand-red group-hover:translate-x-1 transition-transform">
                    <span>Open Category Hub</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: EXECUTIVE CONSULTATION PANEL (TCS STYLE) */}
        <section className="border-t border-border py-16 sm:py-20 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
            <Reveal>
              <div className="rounded-md border border-border bg-card p-8 sm:p-12 shadow-xs">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-4">
                  Executive Solution Advisory
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
                  Accelerate Your {data.categoryTitle} Transformation
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
                  Schedule a confidential architecture discovery session with our senior solution architects to evaluate deployment timelines, ERP integration, and customized proof-of-concept scopes.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto btn btn-primary btn-md inline-flex items-center justify-center gap-2"
                  >
                    <span>Schedule Technical Discovery</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/products"
                    className="w-full sm:w-auto btn btn-outline btn-md inline-flex items-center justify-center gap-2"
                  >
                    <span>View All 20 Enterprise Products</span>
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

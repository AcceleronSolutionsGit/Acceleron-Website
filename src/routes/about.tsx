import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
  Target,
  Compass,
  Building2,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Mail,
  Phone,
  Layers,
  Award,
  ShieldCheck,
  AlertCircle,
  Lightbulb,
  Clock,
} from "lucide-react";
import { Reveal } from "../components/ui/Animations";
import { PageHero } from "../components/ui/PageHero";
import { getAssetUrl } from "../lib/assets";
import { ALL_CLIENTS } from "../data/clientsData";
import { AboutImageSlider } from "../components/ui/AboutImageSlider";
import { OurValuesSection } from "../components/ui/OurValuesGrid";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Acceleron Solutions" },
      {
        name: "description",
        content:
          "Acceleron Solutions bridges decades of industrial lineage with modern enterprise engineering to deliver grounded digital transformation and measurable bottom-line P&L impact.",
      },
    ],
  }),
  component: AboutPage,
});

// SVG Outline maps for locations
function IndiaMapSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M45,10 C50,15 55,20 52,28 C50,32 55,35 60,38 C68,42 72,50 68,58 C62,68 55,80 48,92 C45,86 40,78 35,70 C30,62 25,52 28,45 C30,40 25,32 28,24 Z" />
    </svg>
  );
}

function SingaporeMapSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M15,45 C25,30 65,28 85,40 C90,55 75,70 50,72 C30,72 10,60 15,45 Z" />
    </svg>
  );
}

interface LocationCard {
  city: string;
  country: string;
  label: string;
  address: string;
  email: string;
  phone?: string;
  phones?: string[];
  directionsUrl?: string;
  MapComponent: ({ className }: { className?: string }) => React.JSX.Element;
  isHq?: boolean;
}

const LOCATION_CARDS: LocationCard[] = [
  {
    city: "Kolkata Headquarters",
    country: "India",
    label: "Global HQ & Center of Excellence (CoE)",
    address:
      "3rd Floor, STPI IT Park, Block-DP, Plot-5/1, Sector V, Salt Lake, Kolkata – 700091, West Bengal, India",
    email: "enquiry@acceleronsolutions.io",
    phone: "033-35346200 / 033-35346222",
    phones: ["033-35346200", "033-35346222"],
    directionsUrl: "https://maps.app.goo.gl/PDjDU26TL5tt7HgD6",
    MapComponent: IndiaMapSvg,
    isHq: true,
  },
  {
    city: "Delhi NCR Hub",
    country: "India",
    label: "Enterprise Delivery Center",
    address:
      "Gainwell Ecotech II, 1-C/1, Udyog Vihar, Greater Noida, Delhi NCR – 201306, Uttar Pradesh, India",
    email: "enquiry@acceleronsolutions.io",
    phone: "033-35346200 / 033-35346222",
    phones: ["033-35346200", "033-35346222"],
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=28.4986,77.5348",
    MapComponent: IndiaMapSvg,
  },
  {
    city: "International Footprint",
    country: "Global Reach",
    label: "Strategic Client Reach & Operations",
    address:
      "Active enterprise engagements across USA (West Virginia), Australia (NSW), Singapore, and the Middle East",
    email: "enquiry@acceleronsolutions.io",
    MapComponent: SingaporeMapSvg,
  },
];

const PERFORMANCE_METRICS = [
  {
    metric: "120+",
    label: "Enterprise Projects Completed",
    icon: CheckCircle2,
  },
  {
    metric: "80+",
    label: "Strategic Customers Worldwide",
    icon: Building2,
  },
  {
    metric: "250+",
    label: "Skilled Employees & Specialists",
    icon: Users,
  },
  {
    metric: "4",
    label: "Global Delivery Locations & Hubs",
    icon: MapPin,
  },
];

const CLIENT_LOGOS = ALL_CLIENTS;

function AboutPage() {
  return (
    <main className="relative min-h-screen bg-background">
      {/* 1. STATIONARY HERO */}
      <PageHero
        title="Digital Engineering for Complex Operations"
        subtitle="Combining decades of industrial heritage with modern enterprise engineering to optimize operations, modernize technology and deliver measurable business impact."
        breadcrumbs={[{ label: "About Us" }]}
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=75&w=1200&auto=format&fit=crop"
        ctaText="Explore Our Capabilities"
        ctaHref="/services"
        secondaryCtaText="Consult with Our Architects"
        secondaryCtaHref="/contact#form"
      />

      {/* CURTAIN REVEAL WRAPPER */}
      <div className="relative z-10 bg-background w-full">
        {/* 2. THE ORIGIN STORY & PROBLEM SOLVED */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-24 border-b border-border">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Column: Origin Story & Insight Blocks */}
            <div className="lg:col-span-5 space-y-5">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red">
                  Origin &amp; Heritage
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tight mt-3">
                  Technology Built Around{" "}
                  <span className="text-foreground">Real Business Needs</span>
                </h2>
              </Reveal>

              {/* The Problem We Solve */}
              <Reveal delay={0.1}>
                <div className="p-5 rounded-md border border-border bg-card shadow-xs">
                  <div className="flex items-center gap-2.5 text-brand-red font-bold text-xs uppercase tracking-wider mb-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>The Problem We Solve</span>
                  </div>
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    Digital transformation often falls short when technology is disconnected from operational realities. Heavy industries and complex supply chains need solutions that account for shop-floor processes, asset lifecycles and business compliance.
                  </p>
                </div>
              </Reveal>

              {/* Our Lineage */}
              <Reveal delay={0.15}>
                <div className="p-5 rounded-md border border-brand-red/30 bg-muted/50 shadow-xs">
                  <div className="flex items-center gap-2.5 text-brand-red font-bold text-xs uppercase tracking-wider mb-2">
                    <Building2 className="h-4 w-4 shrink-0" />
                    <span>Our Lineage</span>
                  </div>
                  <p className="text-foreground/90 text-sm sm:text-base leading-relaxed">
                    Born from 80+ years of industrial leadership in engineering, mining and capital goods, Acceleron combines deep operational knowledge with technology and consulting expertise to deliver integrated solutions and services.
                  </p>
                </div>
              </Reveal>

              {/* Our Approach */}
              <Reveal delay={0.2}>
                <div className="p-5 rounded-md border border-border bg-card shadow-xs">
                  <div className="flex items-center gap-2.5 text-foreground font-bold text-xs uppercase tracking-wider mb-2">
                    <Lightbulb className="h-4 w-4 text-amber-500 shrink-0" />
                    <span>Our Approach</span>
                  </div>
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    We bring together domain experts and technical specialists to deliver SAP, Zoho, custom software and AI solutions that address real business challenges and improve operational efficiency.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Image Slider Showcase */}
            <div className="lg:col-span-7">
              <Reveal delay={0.15}>
                <div className="rounded-md overflow-hidden border border-border shadow-xs bg-card p-2 sm:p-3">
                  <AboutImageSlider showCaption={true} />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. CORE MISSION & VISION */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-24 border-b border-border">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                Guiding Principles
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
                Our Vision &amp; Mission
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <Reveal delay={0.1}>
              <div className="group rounded-md border border-border bg-card p-8 sm:p-10 hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-xs h-full flex flex-col justify-between relative">
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md bg-brand-red text-white">
                    <Compass className="h-6 w-6" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-red mb-2">
                    Our Vision
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Trusted Global Solution Partner
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                    “To be a trusted global solution partner to our clients, delivering industry-leading digital transformation, operational resilience, and long-term business impact.”
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Mission */}
            <Reveal delay={0.15}>
              <div className="group rounded-md border border-border bg-card p-8 sm:p-10 hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-xs h-full flex flex-col justify-between relative">
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md bg-brand-red text-white">
                    <Target className="h-6 w-6" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-red mb-2">
                    Our Mission
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Eliminating Friction. Driving Growth.
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                    “To empower enterprises with intelligent cloud platforms, automated workflows, and robust IT governance—eliminating operational friction and driving predictable growth through expert-led innovation.”
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. COMPANY CULTURE & CORE VALUES */}
        <OurValuesSection
          bg="muted"
          kicker="Company Culture & Core Values"
          headline="Engineering Digital Solutions for Industry"
          introCopy="Great work starts with great people. We nurture curious, collaborative and accountable teams, empowering them to learn, grow and take ownership. This people-first culture shapes how we work together and deliver for our clients."
        />

        {/* 5. TRUST SIGNALS & PERFORMANCE METRICS */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-24 border-b border-border">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                Performance Metrics
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight tracking-tight">
                Proven Scale, Industry Standards &amp; Battle-Tested Assets
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                Measurable benchmarks reflecting decades of enterprise reliability, engineering depth, and technical rigor.
              </p>
            </div>
          </Reveal>

          {/* 4-GRID PERFORMANCE METRICS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {PERFORMANCE_METRICS.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.06} className="h-full">
                <div className="rounded-md border border-border bg-card p-6 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex flex-col justify-between">
                  <div>
                    <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center mb-4">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-red tracking-tight mb-2">
                      {item.metric}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
                      {item.label}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6. INDUSTRY CLIENTS SHOWCASE */}
        <section className="bg-muted/30 border-b border-border py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                  Trusted Partnerships
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
                  Our Industry Clients
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
                  Partnering with global leaders, OEMs, heavy mining operators, and industrial enterprises.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5">
              {CLIENT_LOGOS.map((client, idx) => (
                <Reveal key={client.name} delay={idx * 0.02}>
                  <div className="group flex items-center justify-center p-3 sm:p-4 rounded-md border border-border bg-card shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors h-24 sm:h-28 text-center">
                    <img
                      src={getAssetUrl(client.logo)}
                      alt={client.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full max-h-12 sm:max-h-14 max-w-[85%] object-contain"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7. GLOBAL PRESENCE & DELIVERY HUBS */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-24 border-b border-border">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                Global Presence
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
                Our Offices &amp; Delivery Hubs
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
                Strategic delivery hubs and regional offices supporting enterprise clients worldwide.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATION_CARDS.map((loc, i) => (
              <Reveal key={loc.city} delay={i * 0.08}>
                <div
                  className={`relative rounded-md border p-6 transition-colors shadow-xs flex flex-col justify-between h-full bg-card ${
                    loc.isHq
                      ? "border-brand-red/60"
                      : "border-border hover:border-slate-400 dark:hover:border-slate-600"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-md bg-muted text-brand-red border border-border flex items-center justify-center">
                          <loc.MapComponent className="h-6 w-6 text-brand-red" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                            {loc.city}
                            {loc.isHq && (
                              <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-sm bg-brand-red text-white">
                                HQ
                              </span>
                            )}
                          </h3>
                          <p className="text-xs text-muted-foreground font-semibold">{loc.country}</p>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs font-semibold text-brand-red mb-2">
                      {loc.label}
                    </p>

                    {(loc.address || loc.email || loc.phone) && (
                      <div className="space-y-3 text-xs text-muted-foreground leading-relaxed mt-4 pt-4 border-t border-border">
                        {loc.address && (
                          <div className="flex items-start gap-2.5">
                            <MapPin className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                            <span>{loc.address}</span>
                          </div>
                        )}
                        {loc.phone && (
                          <div className="flex items-center gap-2.5">
                            <Phone className="h-4 w-4 text-brand-red shrink-0" />
                            <div className="flex flex-wrap items-center gap-x-2 font-medium text-foreground">
                              {loc.phones ? (
                                loc.phones.map((p, pIdx) => (
                                  <span key={pIdx} className="inline-flex items-center gap-1">
                                    {pIdx > 0 && <span className="text-muted-foreground">/</span>}
                                    <a
                                      href={`tel:${p.replace(/[^0-9+]/g, "")}`}
                                      className="hover:text-brand-red transition-colors"
                                    >
                                      {p}
                                    </a>
                                  </span>
                                ))
                              ) : (
                                <a
                                  href={`tel:${loc.phone.replace(/[^0-9+]/g, "")}`}
                                  className="hover:text-brand-red transition-colors"
                                >
                                  {loc.phone}
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                        {loc.email && (
                          <div className="flex items-center gap-2.5">
                            <Mail className="h-4 w-4 text-brand-red shrink-0" />
                            <a
                              href={`mailto:${loc.email}`}
                              className="hover:text-brand-red transition-colors font-medium text-foreground"
                            >
                              {loc.email}
                            </a>
                          </div>
                        )}
                        {loc.directionsUrl && (
                          <div className="pt-2">
                            <a
                              href={loc.directionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:underline transition-colors"
                            >
                              <span>Get Directions</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 8. EXECUTIVE CONSULTATION PANEL (TCS STYLE) */}
        <section className="py-16 sm:py-20 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
            <Reveal>
              <div className="rounded-md border border-border bg-card p-8 sm:p-12 shadow-xs">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-4">
                  Enterprise Strategic Partnership
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
                  Ready to Discuss Your Enterprise Transformation?
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
                  Schedule a discovery session with our technology architects and domain experts to evaluate your modernization roadmap.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                  <Link
                    to="/contact"
                    hash="form"
                    className="w-full sm:w-auto btn btn-primary btn-md inline-flex items-center justify-center gap-2"
                  >
                    <span>Connect with our Experts</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/services"
                    className="w-full sm:w-auto btn btn-outline btn-md inline-flex items-center justify-center gap-2"
                  >
                    <span>Explore Our Capabilities</span>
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

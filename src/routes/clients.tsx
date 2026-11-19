import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHero } from "../components/ui/PageHero";
import { Reveal } from "../components/ui/Animations";
import { getAssetUrl } from "../lib/assets";
import {
  ArrowRight,
  Building2,
  ShieldCheck,
  CheckCircle2,
  Search,
  Factory,
  Cpu,
  ShoppingBag,
  Sparkles,
  ArrowUpRight,
  Calendar,
  LayoutGrid,
  Grid3X3,
} from "lucide-react";
import { ALL_CLIENTS, type ClientItem } from "../data/clientsData";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Our Clients & Enterprise Partnerships — Acceleron Solutions" },
      {
        name: "description",
        content:
          "Discover the global enterprise leaders, mining operators, OEMs, and Fortune 500 corporations that trust Acceleron Solutions for digital transformation, SAP S/4HANA, and mission-critical enterprise systems.",
      },
    ],
  }),
  component: ClientsPage,
});

const CATEGORIES = [
  { id: "all", label: "All Partnerships", icon: Sparkles },
  { id: "Mining & Heavy Equipment", label: "Mining & Heavy Equipment", icon: Factory },
  { id: "Manufacturing & Engineering", label: "Manufacturing & Engineering", icon: Building2 },
  { id: "Technology & Infrastructure", label: "Technology & Infrastructure", icon: Cpu },
  { id: "Consumer & Services", label: "Consumer & Services", icon: ShoppingBag },
] as const;

const METRICS = [
  {
    value: "120+",
    label: "Enterprise Engagements",
    desc: "Digital systems delivered across heavy industry, mining & conglomerates",
  },
  {
    value: "80+",
    label: "Years Industrial Lineage",
    desc: "Gainwell Group heritage powering mission-critical engineering",
  },
  {
    value: "99.8%",
    label: "SLA Operational Uptime",
    desc: "Mission-critical 24/7 AMS, cloud infrastructure & NOC governance",
  },
  {
    value: "25+",
    label: "Premier Industry Leaders",
    desc: "Long-standing partnerships with tier-1 OEMs and global conglomerates",
  },
];

const ENGAGEMENT_PILLARS = [
  {
    icon: Building2,
    title: "80-Year Gainwell Heritage",
    subtitle: "Heavy Industry DNA",
    desc: "Deep industrial domain mastery in heavy equipment, opencast/underground mining, discrete manufacturing, and complex multi-tier supply chains.",
    highlight: "Gainwell Group Lineage",
  },
  {
    icon: ShieldCheck,
    title: "Full-Stack Certified Delivery",
    subtitle: "Specialized COEs",
    desc: "Dedicated centers of excellence across SAP S/4HANA, Zoho Suite, AWS Cloud, IT Infrastructure, and Cyber Security with certified solution architects.",
    highlight: "ISO & Global Standards",
  },
  {
    icon: CheckCircle2,
    title: "Outcome-Driven Governance",
    subtitle: "Measurable ROI",
    desc: "We don't bill hours; we deliver contracted operational velocity, zero unplanned production downtime, and transparent enterprise ROI.",
    highlight: "SLA-Backed Performance",
  },
];

function ClientsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("" );
  const [viewMode, setViewMode] = useState<"cards" | "logos">("cards");

  const filteredClients = useMemo(() => {
    return ALL_CLIENTS.filter((client) => {
      const matchesCategory =
        selectedCategory === "all" || client.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        client.name.toLowerCase().includes(q) ||
        client.category.toLowerCase().includes(q) ||
        client.description.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_CLIENTS.length };
    ALL_CLIENTS.forEach((c) => {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* SECTION 1: HERO (TCS-Style Fixed Curtain Reveal) */}
      <PageHero
        badge="ENTERPRISE FOOTPRINT & PARTNERSHIPS"
        title="Trusted by Global Industry Leaders"
        subtitle="Engineering mission-critical digital foundations for Fortune 500 corporations, OEMs, heavy equipment manufacturers, and industrial leaders across India, APAC, and North America."
        breadcrumbs={[
          { label: "Who We Are", href: "/about" },
          { label: "Our Clients" },
        ]}
        image={getAssetUrl(
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=75&w=1200&auto=format&fit=crop"
        )}
        ctaText="Explore Partnerships"
        ctaHref="#directory"
        secondaryCtaText="Consult With Leadership"
        secondaryCtaHref="/contact"
      />

      {/* BODY CURTAIN WRAPPER */}
      <div className="relative z-10 bg-background w-full">
        {/* SECTION 2: EXECUTIVE TRUST STRIP (Key Metrics) */}
        <section className="border-b border-border/60 bg-muted/20 py-10 sm:py-12">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {METRICS.map((metric, idx) => (
                <Reveal key={metric.label} delay={idx * 0.05}>
                  <div className="flex flex-col">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-red tracking-tight">
                      {metric.value}
                    </span>
                    <span className="text-sm font-bold text-foreground mt-1">
                      {metric.label}
                    </span>
                    <span className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {metric.desc}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: CLIENT DIRECTORY & INTERACTIVE FILTER */}
        <section id="directory" className="py-16 sm:py-24 border-b border-border/60">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            {/* Header: Centered, balanced, and elegant */}
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-red mb-3">
                  Enterprise Footprint
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                  Industry Leaders Powering Growth with Acceleron
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
                  Delivering mission-critical ERP, enterprise automation, and custom digital platforms across global OEMs, mining conglomerates, and heavy industries.
                </p>
              </div>
            </Reveal>

            {/* Filter Toolbar: Sleek, unified, and responsive */}
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 pb-6 mb-8 sm:mb-10 border-b border-border/60">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 no-scrollbar">
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  const count = categoryCounts[cat.id] ?? 0;

                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        isActive
                          ? "bg-brand-red text-white shadow-xs"
                          : "text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`ml-1.5 text-[10px] font-mono ${
                          isActive ? "text-white/80" : "text-muted-foreground"
                        }`}
                      >
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Field & View Switcher */}
              <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search client or sector..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-7 py-1.5 rounded-full border border-border bg-card text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-brand-red focus:border-brand-red transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
                      aria-label="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* View Switcher (Desktop/Tablet) */}
                <div className="hidden sm:inline-flex items-center p-0.5 rounded-full border border-border bg-muted/40 shrink-0">
                  <button
                    onClick={() => setViewMode("cards")}
                    className={`p-1.5 rounded-full text-xs transition-colors ${
                      viewMode === "cards"
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    title="Detailed Card View"
                    aria-label="Detailed Card View"
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setViewMode("logos")}
                    className={`p-1.5 rounded-full text-xs transition-colors ${
                      viewMode === "logos"
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    title="Compact Logo Wall"
                    aria-label="Compact Logo Wall"
                  >
                    <Grid3X3 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Client Grid Rendering */}
            {filteredClients.length > 0 ? (
              viewMode === "cards" ? (
                /* Mode 1: Detailed Cards (Clean, No Box-in-a-Box Clutter) */
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {filteredClients.map((client, idx) => (
                    <Reveal key={client.id} delay={Math.min(0.2, (idx % 4) * 0.04)}>
                      <div className="group relative flex flex-col justify-between p-5 rounded-lg border border-border bg-card hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-md transition-all duration-300 h-full">
                        <div>
                          {/* Clean Logo Viewport - No clunky inner box borders */}
                          <div className="h-20 w-full flex items-center justify-center p-2 mb-4 bg-muted/20 dark:bg-muted/10 rounded-md">
                            <img
                              src={getAssetUrl(client.logo)}
                              alt={client.name}
                              loading="lazy"
                              decoding="async"
                              className="max-h-12 w-auto max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>

                          {/* Sector & Name */}
                          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-red block mb-1">
                            {client.category}
                          </span>
                          <h3 className="text-sm font-bold text-foreground group-hover:text-brand-red transition-colors">
                            {client.name}
                          </h3>

                          {/* Description */}
                          <p className="text-xs text-muted-foreground leading-relaxed mt-2 line-clamp-2">
                            {client.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              ) : (
                /* Mode 2: Compact Logo Wall (Ultra-clean 6-column directory) */
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                  {filteredClients.map((client, idx) => (
                    <Reveal key={client.id} delay={Math.min(0.2, (idx % 6) * 0.02)}>
                      <div className="group relative flex flex-col items-center justify-center p-4 rounded-lg border border-border bg-card hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-sm transition-all h-28 text-center">
                        <img
                          src={getAssetUrl(client.logo)}
                          alt={client.name}
                          loading="lazy"
                          decoding="async"
                          className="max-h-12 w-auto max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="text-[11px] font-semibold text-foreground truncate max-w-full mt-2 group-hover:text-brand-red transition-colors">
                          {client.name}
                        </span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )
            ) : (
              <div className="rounded-lg border border-dashed border-border p-12 text-center bg-card">
                <Search className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                <h3 className="text-base font-bold text-foreground mb-1">
                  No partners found matching "{searchQuery}"
                </h3>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-4">
                  Try adjusting your search criteria or switch back to "All Partnerships".
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="px-4 py-2 rounded-full bg-brand-red text-white text-xs font-semibold hover:bg-brand-red-dark transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 4: WHY CLIENTS CHOOSE ACCELERON */}
        <section className="py-16 sm:py-24 border-b border-border/60 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-red mb-3">
                  Enterprise Value Proposition
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                  Why Global Enterprises Partner with Acceleron
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base mt-4 leading-relaxed">
                  We blend 80 years of industrial heavy equipment lineage with bleeding-edge enterprise ERP, cloud infrastructure, and AI engineering.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {ENGAGEMENT_PILLARS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.1}>
                  <div className="rounded-md border border-border bg-card p-6 sm:p-8 hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-xs h-full flex flex-col justify-between">
                    <div>
                      <div className="h-11 w-11 rounded-md bg-brand-red/10 text-brand-red flex items-center justify-center mb-6">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-red block mb-1">
                        {item.subtitle}
                      </span>
                      <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-foreground">
                      <span>{item.highlight}</span>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: EXECUTIVE STRATEGIC PARTNERSHIP PANEL (Tier-1 Standard) */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="rounded-lg border border-border bg-card p-8 sm:p-12 lg:p-16 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-red mb-3">
                      Executive Engagement
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-tight mb-4">
                      Ready to Scale Your Enterprise Architecture?
                    </h2>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
                      Engage directly with our practice directors, enterprise architects, and solution strategists to evaluate your IT modernization roadmap, SAP S/4HANA transitions, or custom automation platforms.
                    </p>
                    <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>Confidential Enterprise NDA</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>Dedicated Solution Architect</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>Fixed-Price / SLA Models</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
                    <Link
                      to="/contact"
                      hash="form"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark text-white px-6 py-3.5 text-sm font-semibold shadow-sm transition-all"
                    >
                      <Calendar className="h-4 w-4" />
                      <span>Schedule Executive Briefing</span>
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                    <Link
                      to="/about"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card hover:bg-muted/50 text-foreground px-6 py-3.5 text-sm font-semibold transition-colors"
                    >
                      <Building2 className="h-4 w-4" />
                      <span>Explore Our Heritage</span>
                      <ArrowUpRight className="h-4 w-4 ml-1" />
                    </Link>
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

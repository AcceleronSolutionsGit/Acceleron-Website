import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHero } from "../components/ui/PageHero";
import { Reveal } from "../components/ui/Animations";
import { getAssetUrl } from "../lib/assets";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Cpu,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Our Strategic Partners & Global Alliances — Acceleron Solutions" },
      {
        name: "description",
        content:
          "Discover our trusted ecosystem of certified enterprise partners, including SAP S/4HANA, RISE with SAP, Zoho Suite, AWS Cloud, Microsoft Azure, and Trimble.",
      },
    ],
  }),
  component: PartnersPage,
});

interface PartnerItem {
  id: string;
  name: string;
  tier: string;
  category: "Enterprise ERP" | "Enterprise Automation" | "Cloud & Infrastructure" | "Industrial Telematics";
  logo: string;
  description: string;
  competencies: string[];
  ctaHref: string;
  ctaLabel: string;
}

const PARTNERS: PartnerItem[] = [
  {
    id: "sap-s4hana",
    name: "SAP S/4HANA",
    tier: "Certified SAP Silver Partner",
    category: "Enterprise ERP",
    logo: "/sap_s4hana-transparentbg.png",
    description:
      "Empower your business with next-generation ERP capabilities. As a certified SAP partner backed by Gainwell's 80-year industrial pedigree, we deliver comprehensive end-to-end Greenfield implementations, Brownfield conversions, and 24/7 SLA-backed AMS governance.",
    competencies: [
      "Clean-Core Architecture",
      "Greenfield & Brownfield S/4HANA",
      "BTP Integration Suite",
      "24/7 Managed AMS SLAs",
    ],
    ctaHref: "/services/sap",
    ctaLabel: "Explore SAP Practice",
  },
  {
    id: "rise-with-sap",
    name: "RISE with SAP",
    tier: "Strategic Cloud Transformation",
    category: "Enterprise ERP",
    logo: "/vital-wires-Rise-with-SAP-3.png",
    description:
      "Accelerate your transition to the cloud with RISE with SAP. We deliver tailored Business-Transformation-as-a-Service, optimizing license utilization, clean-core governance, and cloud infrastructure with zero operational disruption.",
    competencies: [
      "Transformation as a Service",
      "Cloud Infrastructure Optimization",
      "Zero-Disruption Cutover",
      "Clean-Core Governance",
    ],
    ctaHref: "/services/sap/rise-with-s4hana",
    ctaLabel: "Explore RISE with SAP",
  },
  {
    id: "zoho-suite",
    name: "Zoho Suite",
    tier: "Premium Implementation Partner",
    category: "Enterprise Automation",
    logo: "/ZOHO_logo_2023.svg_.png",
    description:
      "Unify front-office, middle-tier, and back-office operations with Zoho's comprehensive 55+ business application suite. As a Zoho Premium Implementation Partner, we architect, customize, and deploy turnkey solutions across Zoho One, CRM Plus, Creator, and Books.",
    competencies: [
      "Zoho One Enterprise Architecture",
      "Low-Code Creator Applications",
      "CRM & Sales Workflow Automation",
      "Bi-Directional ERP Connectors",
    ],
    ctaHref: "/services/zoho",
    ctaLabel: "Explore Zoho Practice",
  },
  {
    id: "aws-cloud",
    name: "Amazon Web Services (AWS)",
    tier: "Advanced Cloud Consulting Partner",
    category: "Cloud & Infrastructure",
    logo: "/AWS_Logo.png",
    description:
      "Scale your infrastructure reliably with Amazon Web Services. We engineer enterprise landing zones, SAP on AWS workloads, hardened perimeter security, and highly available multi-region disaster recovery systems.",
    competencies: [
      "Enterprise Landing Zones",
      "SAP on AWS Workloads",
      "Well-Architected Reviews",
      "Automated DR & High Availability",
    ],
    ctaHref: "/services/it-infrastructure",
    ctaLabel: "Explore Cloud Practice",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    tier: "Cloud & Workplace Solutions Partner",
    category: "Cloud & Infrastructure",
    logo: "/Microsoft_logo.png",
    description:
      "Enhance productivity, enterprise identity, and cyber defense across Microsoft Azure, Microsoft 365, and Windows Server infrastructure. We build secure hybrid environments and zero-trust perimeter governance.",
    competencies: [
      "Azure Hybrid Infrastructure",
      "Microsoft 365 Tenant Governance",
      "Active Directory & IAM Security",
      "Zero-Trust Identity Defense",
    ],
    ctaHref: "/services/it-infrastructure",
    ctaLabel: "Explore Infrastructure Practice",
  },
  {
    id: "trimble",
    name: "Trimble",
    tier: "Strategic Telemetry & IoT Partner",
    category: "Industrial Telematics",
    logo: "/TRIMBLE.png",
    description:
      "Leverage advanced positioning, machine telemetry, and connected site technologies for heavy industry, mining, and civil construction. Our deep partnership with Trimble enables real-time asset telemetry and predictive health integrations.",
    competencies: [
      "Connected Site Technology",
      "Heavy Machine Telemetry",
      "Mining Fleet Monitoring",
      "IoT Real-Time Sensor Telemetry",
    ],
    ctaHref: "/products/inplant-logistics",
    ctaLabel: "Explore Telemetry Solutions",
  },
];

const PARTNER_METRICS = [
  {
    value: "6+",
    label: "Global Technology Alliances",
    desc: "Certified partnerships with world-leading enterprise platforms",
  },
  {
    value: "250+",
    label: "Certified Solution Engineers",
    desc: "Dedicated architects across SAP, Zoho, AWS & Microsoft",
  },
  {
    value: "80+",
    label: "Years Industrial Lineage",
    desc: "Gainwell Group heritage delivering mission-critical engineering",
  },
  {
    value: "99.8%",
    label: "SLA Operational Availability",
    desc: "Sustained high-availability multi-cloud enterprise support",
  },
];

const ALLIANCE_PILLARS = [
  {
    icon: Building2,
    title: "Domain Mastery & Gainwell Pedigree",
    subtitle: "Heavy Industry DNA",
    desc: "Our alliance practices combine world-class enterprise software with 80 years of hands-on industrial expertise in heavy equipment, mining, manufacturing, and supply chains.",
  },
  {
    icon: ShieldCheck,
    title: "Certified Full-Lifecycle Delivery",
    subtitle: "End-to-End Governance",
    desc: "From initial enterprise architecture and Greenfield implementation to custom middleware, cloud migration, and 24/7 SLA-backed AMS support.",
  },
  {
    icon: CheckCircle2,
    title: "Outcome-Driven Co-Innovation",
    subtitle: "Measurable Impact",
    desc: "We co-innovate with platform partners to build proprietary industry connectors, automated compliance frameworks, and applied AI systems.",
  },
];

function PartnersPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = useMemo(() => {
    return [
      { id: "all", label: "All Alliances" },
      { id: "Enterprise ERP", label: "Enterprise ERP" },
      { id: "Enterprise Automation", label: "Enterprise Automation" },
      { id: "Cloud & Infrastructure", label: "Cloud & Infrastructure" },
      { id: "Industrial Telematics", label: "Industrial Telematics" },
    ];
  }, []);

  const filteredPartners = useMemo(() => {
    if (selectedCategory === "all") return PARTNERS;
    return PARTNERS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* SECTION 1: HERO (TCS-Style Fixed Curtain Reveal) */}
      <PageHero
        badge="WHO WE ARE • STRATEGIC ALLIANCES"
        title="Global Technology Alliances & Ecosystem"
        subtitle="We partner with the world's leading enterprise platforms and technology innovators to engineer scalable, mission-critical digital systems with certified expertise."
        breadcrumbs={[
          { label: "Who We Are", href: "/about" },
          { label: "Partners" },
        ]}
        image={getAssetUrl(
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=75&w=1200&auto=format&fit=crop"
        )}
        ctaText="Explore Alliances"
        ctaHref="#partners-grid"
        secondaryCtaText="Consult With Leadership"
        secondaryCtaHref="/contact"
      />

      {/* BODY CURTAIN WRAPPER */}
      <div className="relative z-10 bg-background w-full">
        {/* SECTION 2: METRICS STRIP */}
        <section className="border-b border-border/60 bg-muted/20 py-10 sm:py-12">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {PARTNER_METRICS.map((metric, idx) => (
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

        {/* SECTION 3: PARTNERS DIRECTORY */}
        <section id="partners-grid" className="py-16 sm:py-24 border-b border-border/60">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-red mb-3">
                  Strategic Alliance Network
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                  Certified Platforms Powering Enterprise Modernization
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
                  Delivering deep competencies, certified solution architects, and continuous co-innovation across global technology leaders.
                </p>
              </div>
            </Reveal>

            {/* Filter Pills */}
            <div className="flex items-center justify-center gap-2 flex-wrap mb-10 sm:mb-14">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const count =
                  cat.id === "all"
                    ? PARTNERS.length
                    : PARTNERS.filter((p) => p.category === cat.id).length;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-all ${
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

            {/* Partners Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredPartners.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.08}>
                  <div className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-lg border border-border bg-card hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-md transition-all duration-300 h-full">
                    <div>
                      {/* Logo Container */}
                      <div className="h-24 w-full flex items-center justify-center p-4 rounded-md bg-white border border-slate-200 dark:border-slate-800 mb-5 shadow-2xs">
                        <img
                          src={getAssetUrl(item.logo)}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="max-h-14 w-auto max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      {/* Tier & Category */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-brand-red">
                          {item.tier}
                        </span>
                        <span className="text-[10px] uppercase font-semibold text-muted-foreground">
                          {item.category}
                        </span>
                      </div>

                      {/* Name */}
                      <h3 className="text-xl font-bold text-foreground group-hover:text-brand-red transition-colors mb-3">
                        {item.name}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                        {item.description}
                      </p>

                      {/* Competencies Badges */}
                      <div className="space-y-1.5 pt-4 border-t border-border/50">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-foreground/80 block mb-2">
                          Certified Competencies
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.competencies.map((comp) => (
                            <span
                              key={comp}
                              className="text-[11px] font-medium px-2 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border/40"
                            >
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Action Link */}
                    <div className="pt-5 mt-6 border-t border-border/60 flex items-center justify-between">
                      <Link
                        to={item.ctaHref}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:underline"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <span className="text-[11px] text-muted-foreground font-medium">
                        Verified Ecosystem
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: WHY PARTNER WITH ACCELERON */}
        <section className="py-16 sm:py-24 border-b border-border/60 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-red mb-3">
                  Strategic Synergy
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                  Why Global Technology Leaders Partner with Acceleron
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base mt-4 leading-relaxed">
                  We bridge bleeding-edge software platforms with heavy industrial realities, accelerating adoption and ensuring enterprise client retention.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {ALLIANCE_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 0.1}>
                  <div className="rounded-md border border-border bg-card p-6 sm:p-8 hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-xs h-full flex flex-col justify-between">
                    <div>
                      <div className="h-11 w-11 rounded-md bg-brand-red/10 text-brand-red flex items-center justify-center mb-6">
                        <pillar.icon className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-red block mb-1">
                        {pillar.subtitle}
                      </span>
                      <h3 className="text-xl font-bold text-foreground mb-3">{pillar.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{pillar.desc}</p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-foreground">
                      <span className="text-brand-red">Alliance Standard</span>
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: EXECUTIVE PARTNERSHIP PANEL (Tier-1 Standard) */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="rounded-lg border border-border bg-card p-8 sm:p-12 lg:p-16 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-red mb-3">
                      Alliance Co-Innovation
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-tight mb-4">
                      Interested in Partnering with Acceleron Solutions?
                    </h2>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
                      We welcome technology providers, cloud platforms, independent software vendors (ISVs), and industrial OEMs to expand their enterprise market presence across India and global delivery markets.
                    </p>
                    <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>Dedicated Alliance Manager</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>Joint Go-To-Market &amp; Co-Selling</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>Certified COE Enablement</span>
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
                      <span>Schedule Alliance Briefing</span>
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

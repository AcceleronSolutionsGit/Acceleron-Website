import { createFileRoute } from "@tanstack/react-router";
import {
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  Briefcase,
  Layers,
  Headphones,
  Cloud,
  AlertOctagon,
  Gauge,
  TrendingDown,
  Sparkles,
  Compass,
  BarChart3,
  Rocket,
  Cpu,
  ShieldCheck,
  TrendingUp,
  ChevronDown,
} from "lucide-react";
import { Reveal } from "../../components/ui/Animations";
import { PageHero } from "../../components/ui/PageHero";
import { Link } from "@tanstack/react-router";
import { getAssetUrl } from "../../lib/assets";
import { useState } from "react";

export const Route = createFileRoute("/services/sap")({
  head: () => ({
    meta: [
      { title: "SAP Consulting & S/4HANA Modernization | Acceleron Solutions" },
      {
        name: "description",
        content:
          "End-to-end SAP practice delivering S/4HANA migration, clean core BTP architectures, RISE with SAP advisory, and SLA-backed 24/7 AMS support.",
      },
    ],
  }),
  component: SAPPage,
});

const SAP_METRICS = [
  {
    value: "40+",
    label: "Enterprise SAP Engagements",
    desc: "Delivered across heavy engineering, mining, automotive, and capital goods.",
    icon: Briefcase,
  },
  {
    value: "10+",
    label: "S/4HANA Transformations",
    desc: "Greenfield, Brownfield & Selective Data Transition (SDT) programs.",
    icon: Layers,
  },
  {
    value: "25+",
    label: "Active AMS Engagements",
    desc: "24/7 Level-1 to Level-4 ITIL-governed application support.",
    icon: Headphones,
  },
  {
    value: "99.98%",
    label: "Production SLA Compliance",
    desc: "Continuous system availability, minimal downtime, and proactive monitoring.",
    icon: ShieldCheck,
  },
];

const CLIENT_CHALLENGES = [
  {
    title: "Business Disruption During Migration",
    text: "Preventing operational downtime in production lines, supply chain logistics, and monthly financial close during S/4HANA transitions.",
    icon: AlertOctagon,
  },
  {
    title: "HANA & Transaction Latency",
    text: "Eliminating heavy custom code (Z-programs) inefficiencies, table locks, and memory bottlenecks across core modules.",
    icon: Gauge,
  },
  {
    title: "Escalating Support & Ticket Overhead",
    text: "Transitioning legacy ECC maintenance from costly reactive fire-fighting to automated, tool-based AMS governance.",
    icon: TrendingDown,
  },
  {
    title: "Underutilized BTP & SAC Capabilities",
    text: "Extending ERP core capabilities with SAP BTP, Fiori mobile apps, and SAC predictive forecasting without modifying core tables.",
    icon: Sparkles,
  },
  {
    title: "Complex Cloud & Hybrid Governance",
    text: "Navigating RISE with SAP, private hyperscaler hosting (AWS, Azure, GCP), and legacy integration touchpoints safely.",
    icon: Compass,
  },
];

const SAP_CAPABILITIES = [
  {
    title: "SAP S/4HANA Implementation",
    tagline: "Clean Core Architecture",
    text: "Greenfield, Bluefield, and Brownfield migrations to SAP S/4HANA with automated code remediation, best-practice industry templates, and zero business disruption.",
    href: "/services/sap/sap-s-4hana-implementation",
    logo: "/icons/sap/SAP_S4HNA-removebg-preview.png",
  },
  {
    title: "Application Management Services (AMS)",
    tagline: "24/7 SLA-Governed Operations",
    text: "End-to-end functional and technical support across FI/CO, MM, SD, PP, PM, and EWM with ITIL compliance, ticket reduction frameworks, and proactive system health checks.",
    href: "/services/sap/sap-ams",
    logo: "/icons/sap/SAP_AMS__1_-removebg-preview.png",
  },
  {
    title: "RISE with SAP Advisory",
    tagline: "Business Transformation as a Service",
    text: "Consolidated enterprise transformation covering S/4HANA Cloud infrastructure, Signavio business process intelligence, licensing advisory, and hyperscaler operations.",
    href: "/services/sap/rise-with-s-4hana-implementation",
    logo: "/icons/sap/RISE_with_SAP_s4_HANA-removebg-preview.png",
  },
  {
    title: "SAP Cloud Integration (CPI & BTP)",
    tagline: "High-Throughput Middleware",
    text: "Seamless bidirectional API connectivity integrating SAP S/4HANA with legacy databases, Salesforce, Zoho, e-commerce channels, and shop-floor SCADA/IoT sensors.",
    href: "/services/sap/sap-integration",
    logo: "/icons/sap/SAP_Integration_to_Cloud-removebg-preview.png",
  },
  {
    title: "SAP Cloud Migration & Infrastructure",
    tagline: "Multi-Hyperscaler Hosting",
    text: "Low-risk migration of multi-terabyte SAP ECC and S/4HANA workloads to AWS, Azure, and Google Cloud with automated disaster recovery and cost optimization.",
    href: "/services/sap/sap-cloud-migration",
    logo: "/icons/sap/SAP_Integration_to_Cloud-removebg-preview.png",
  },
  {
    title: "AuditComply & SAP Governance",
    tagline: "Automated SoD & ITGC Auditing",
    text: "Acceleron's proprietary SAP compliance engine automating Segregation of Duties (SoD) audits, IT General Controls (ITGC) monitoring, and statutory risk governance.",
    href: "/services/sap/audit-comply",
    logo: "/sap_s4hana-transparentbg.png",
  },
];

const BUSINESS_VALUES = [
  {
    title: "Executive Visibility",
    desc: "Unified SAP Analytics Cloud (SAC) dashboards offering real-time visibility across P&L, supply chains, and inventory.",
    icon: BarChart3,
  },
  {
    title: "Clean Core Agility",
    desc: "Decouple customizations via SAP BTP extensions, ensuring frictionless future upgrade cycles and compliance.",
    icon: Rocket,
  },
  {
    title: "Process Automation",
    desc: "Automated reconciliation, approval matrices, and procurement workflows eliminating error-prone manual intervention.",
    icon: Cpu,
  },
  {
    title: "Long-Term Scalability",
    desc: "Enterprise SAP architectures engineered to absorb mergers, multi-plant expansions, and international rollouts.",
    icon: TrendingUp,
  },
  {
    title: "Mission-Critical Continuity",
    desc: "Guaranteed 99.98% production uptime backed by multi-region disaster recovery protocols and proactive monitoring.",
    icon: ShieldCheck,
  },
];

const METHODOLOGY_STEPS = [
  {
    step: "01",
    phase: "Discovery & Gap Analysis",
    desc: "Detailed AS-IS process mapping, custom code audit (Z-programs), and business value assessment.",
    deliverable: "Readiness Blueprint & Scope Matrix",
  },
  {
    step: "02",
    phase: "Architecture & Blueprint",
    desc: "Target architecture design, Clean Core BTP strategy, data migration modeling, and integration topology.",
    deliverable: "Validated Solution Design (BPD)",
  },
  {
    step: "03",
    phase: "Clean Core Build & Integration",
    desc: "Configuration, ABAP RAP/CAP development, middleware CPI flows, unit testing, and sandbox validation.",
    deliverable: "Configured Prototype & Test Scripts",
  },
  {
    step: "04",
    phase: "Cutover, Go-Live & Hypercare",
    desc: "Mock cutovers, dry runs, production migration, end-user enablement, and 90-day stabilization support.",
    deliverable: "Operational Handover & Steady-State AMS",
  },
];

function SAPPage() {
  const [showAllChallenges, setShowAllChallenges] = useState(false);
  const [showAllCapabilities, setShowAllCapabilities] = useState(false);
  const [showAllValues, setShowAllValues] = useState(false);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* ═══════════════════ SECTION 1: FIXED CURTAIN HERO ═══════════════════ */}
      <PageHero
        badge="ENTERPRISE SAP PRACTICE • RUN SIMPLE"
        title="SAP Consulting & S/4HANA Modernization"
        subtitle="Decades of industrial lineage combined with deep SAP S/4HANA, RISE, BTP, and 24/7 AMS expertise to optimize mission-critical operations with zero business disruption."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "SAP" },
        ]}
        image="/sap/SAP Hub - SAP Home Cover page Acceleron Solutions.jpg"
        ctaText="Talk to Our SAP Architects"
        ctaHref="/contact#form"
        secondaryCtaText="Explore Capabilities"
        secondaryCtaHref="#capabilities"
      />

      {/* ═══════════════════ SECTION 2: SAP AT A GLANCE (KEY METRICS) ═══════════════════ */}
      <section className="relative bg-background py-12 sm:py-16 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                Practice Track Record
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Enterprise Scale. Architectural Depth.
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2.5 max-w-2xl mx-auto leading-relaxed">
                Backed by Gainwell Group's industrial heritage, our SAP practice delivers rigorous, SLA-governed outcomes for high-volume enterprise operations.
              </p>
            </div>
          </Reveal>

          {/* 4-Column Executive Metrics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4.5">
            {SAP_METRICS.map((item, idx) => (
              <Reveal key={item.label} delay={0.05 * idx} className="h-full">
                <div className="group relative h-full rounded-lg border border-border/70 bg-card p-4 sm:p-5 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="h-9 w-9 rounded-md bg-muted text-brand-red flex items-center justify-center">
                        <item.icon className="h-4.5 w-4.5" />
                      </div>
                      <span className="text-[10px] font-mono text-muted-foreground/60 tracking-wider uppercase">
                        KPI 0{idx + 1}
                      </span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight mb-1">
                      {item.value}
                    </div>
                    <h3 className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
                      {item.label}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-muted-foreground mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ SECTION 3: STRATEGIC CLIENT CHALLENGES ═══════════════════ */}
      <section className="relative bg-muted/20 py-12 sm:py-16 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                Strategic Imperative
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight">
                Architecting SAP for Continuity, Speed &amp; Compliance
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2.5 max-w-2xl mx-auto leading-relaxed">
                We partner with enterprise leaders to resolve five core operational bottlenecks across their SAP landscapes:
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 sm:gap-4">
            {CLIENT_CHALLENGES.map((card, i) => (
              <div
                key={card.title}
                className={i >= 3 && !showAllChallenges ? "hidden sm:block h-full" : "block h-full"}
              >
                <Reveal delay={0.04 * i} className="h-full">
                  <div className="group relative h-full rounded-lg border border-border/70 bg-card p-4 sm:p-5 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="h-9 w-9 rounded-md bg-muted text-brand-red flex items-center justify-center">
                          <card.icon className="h-4.5 w-4.5" />
                        </div>
                        <span className="text-[11px] font-mono font-medium text-muted-foreground/60">
                          0{i + 1}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1.5 group-hover:text-brand-red transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {card.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>

          {CLIENT_CHALLENGES.length > 3 && (
            <div className="sm:hidden pt-4 text-center">
              <button
                type="button"
                onClick={() => setShowAllChallenges(!showAllChallenges)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark py-1.5 px-3 rounded-md border border-brand-red/30 bg-brand-red/5 cursor-pointer"
                aria-expanded={showAllChallenges}
              >
                <span>{showAllChallenges ? "Show fewer challenges" : `+ View ${CLIENT_CHALLENGES.length - 3} more challenges`}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${showAllChallenges ? "rotate-180" : ""}`} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════ SECTION 4: PRACTICE CAPABILITIES ═══════════════════ */}
      <section id="capabilities" className="relative bg-background py-14 sm:py-20 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                Practice Portfolio
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
                Core SAP Practice Offerings
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Comprehensive advisory, implementation, integration, and managed services engineered for mission-critical enterprise environments.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4.5 sm:gap-6">
            {SAP_CAPABILITIES.map((cap, i) => (
              <div
                key={cap.title}
                className={i >= 3 && !showAllCapabilities ? "hidden md:block h-full" : "block h-full"}
              >
                <Reveal delay={i * 0.05} className="h-full">
                  <Link to={cap.href as any} className="block h-full group">
                    <div className="rounded-xl border border-border/70 bg-card p-5 sm:p-6 h-full transition-all hover:border-slate-400 dark:hover:border-slate-600 shadow-xs hover:shadow-md flex flex-col justify-between relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div>
                        {/* Header: Logo & Action Arrow */}
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div className="flex h-11 w-auto max-w-[150px] shrink-0 items-center justify-center rounded-md bg-white px-2.5 py-1 border border-slate-100 dark:border-slate-800 shadow-2xs">
                            <img
                              src={getAssetUrl(cap.logo || "/sap_s4hana-transparentbg.png")}
                              alt={cap.title}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-auto max-h-8 object-contain"
                            />
                          </div>
                          <span className="h-8 w-8 rounded-md bg-muted text-muted-foreground group-hover:text-brand-red group-hover:bg-brand-red/10 flex items-center justify-center transition-colors">
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>

                        {/* Tagline & Title */}
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-1">
                          {cap.tagline}
                        </div>
                        <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2 group-hover:text-brand-red transition-colors">
                          {cap.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {cap.text}
                        </p>
                      </div>

                      {/* Clean Corporate Action Link */}
                      <div className="mt-5 pt-3.5 border-t border-border/60 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red group-hover:text-brand-red-dark transition-colors">
                          <span>Explore Practice Scope</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>

          {SAP_CAPABILITIES.length > 3 && (
            <div className="md:hidden pt-4 text-center">
              <button
                type="button"
                onClick={() => setShowAllCapabilities(!showAllCapabilities)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark py-1.5 px-3 rounded-md border border-brand-red/30 bg-brand-red/5 cursor-pointer"
                aria-expanded={showAllCapabilities}
              >
                <span>{showAllCapabilities ? "Show fewer offerings" : `+ View ${SAP_CAPABILITIES.length - 3} more offerings`}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${showAllCapabilities ? "rotate-180" : ""}`} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════ SECTION 5: BUSINESS VALUE REALIZATION ═══════════════════ */}
      <section className="relative bg-muted/20 py-12 sm:py-16 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                Value Realization
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Measurable Business Value Delivered
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2.5 max-w-2xl mx-auto leading-relaxed">
                Targeted architectural enhancements that translate directly into reduced cycle times, improved working capital, and operational resilience.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 sm:gap-4">
            {BUSINESS_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className={idx >= 3 && !showAllValues ? "hidden md:block h-full" : "block h-full"}
              >
                <Reveal delay={0.04 * idx} className="h-full">
                  <div className="group relative h-full rounded-lg border border-border/70 bg-card p-4 sm:p-5 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="h-9 w-9 rounded-md bg-muted text-brand-red flex items-center justify-center">
                          <val.icon className="h-4.5 w-4.5" />
                        </div>
                        <span className="text-[11px] font-mono font-medium text-muted-foreground/60">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1.5 group-hover:text-brand-red transition-colors">
                        {val.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>

          {BUSINESS_VALUES.length > 3 && (
            <div className="md:hidden pt-4 text-center">
              <button
                type="button"
                onClick={() => setShowAllValues(!showAllValues)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark py-1.5 px-3 rounded-md border border-brand-red/30 bg-brand-red/5 cursor-pointer"
                aria-expanded={showAllValues}
              >
                <span>{showAllValues ? "Show fewer pillars" : `+ View ${BUSINESS_VALUES.length - 3} more value pillars`}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${showAllValues ? "rotate-180" : ""}`} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════ SECTION 6: DELIVERY METHODOLOGY (SAP ACTIVATE) ═══════════════════ */}
      <section className="relative bg-background py-14 sm:py-20 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                Execution Framework
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
                SAP Activate Delivery Lifecycle
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Structured, de-risked methodology aligned with global SAP standards to guarantee on-time cutover and zero business downtime.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {METHODOLOGY_STEPS.map((m, idx) => (
              <Reveal key={m.step} delay={idx * 0.06} className="h-full">
                <div className="group relative rounded-lg border border-border/70 bg-card p-5 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="text-xs font-mono font-bold text-brand-red px-2 py-0.5 rounded-sm bg-muted border border-border">
                        PHASE {m.step}
                      </span>
                      <CheckCircle2 className="h-4 w-4 text-muted-foreground/50 group-hover:text-brand-red transition-colors" />
                    </div>

                    <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1.5 group-hover:text-brand-red transition-colors">
                      {m.phase}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                      {m.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/60">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground/70 font-semibold mb-0.5">
                      Key Milestone
                    </div>
                    <div className="text-xs font-medium text-foreground">
                      {m.deliverable}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ SECTION 7: EXECUTIVE CTA / NEXT STEPS ═══════════════════ */}
      <section className="relative bg-muted/30 py-14 sm:py-20 border-b border-border text-center">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl relative z-10">
          <Reveal>
            <div className="rounded-xl border border-border bg-card p-8 sm:p-12 shadow-sm relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">
                  Executive Consultation
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Ready to Modernize Your SAP Landscape?
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Engage directly with our certified SAP enterprise architects to conduct a complimentary Clean Core readiness audit and S/4HANA migration roadmap.
                </p>
                <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    to="/contact"
                    hash="form"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all w-full sm:w-auto"
                  >
                    <span>Schedule Executive Briefing</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-muted/40 hover:bg-muted px-6 py-3 text-sm font-semibold text-foreground transition-all w-full sm:w-auto"
                  >
                    <span>Explore All Practices</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

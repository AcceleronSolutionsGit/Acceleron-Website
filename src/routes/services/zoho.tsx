import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Briefcase,
  Layers,
  Building2,
  Users,
  CreditCard,
  Database,
  Cpu,
  Mail,
  Phone,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  BarChart3,
  TrendingUp,
  Award,
  AlertOctagon,
  Gauge,
  TrendingDown,
  Sparkles,
  Compass,
  DollarSign,
  Workflow,
} from "lucide-react";
import { Reveal } from "../../components/ui/Animations";
import { PageHero } from "../../components/ui/PageHero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";
import { Link } from "@tanstack/react-router";
import { getAssetUrl } from "../../lib/assets";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export const Route = createFileRoute("/services/zoho")({
  head: () => ({
    meta: [
      { title: "Zoho Enterprise Solutions & Process Automation | Acceleron Solutions" },
      {
        name: "description",
        content:
          "Certified Zoho Advanced Practice delivering enterprise CRM, Zoho Books accounting with Indian GST compliance, Zoho HRMS, and Zoho One implementations with custom SAP integrations.",
      },
    ],
  }),
  component: ZohoPage,
});

const ZOHO_METRICS = [
  {
    value: "100+",
    label: "Enterprise Deployments",
    desc: "Delivered across heavy engineering, mining, EPC, logistics, and retail.",
    icon: Briefcase,
  },
  {
    value: "45+",
    label: "Integrated Business Apps",
    desc: "Single sign-on, unified database, and cross-functional low-code automation.",
    icon: Layers,
  },
  {
    value: "6-8 Wks",
    label: "Average Time to Value",
    desc: "Accelerated deployment methodology vs. 9-12 month legacy ERP implementations.",
    icon: Workflow,
  },
  {
    value: "99.9%",
    label: "High-Availability Cloud Uptime",
    desc: "Continuous cloud stability, automated disaster recovery, and enterprise SLA governance.",
    icon: ShieldCheck,
  },
];

const CLIENT_CHALLENGES = [
  {
    title: "Disconnected SaaS Silos & Manual Re-entry",
    text: "Operating disjointed point tools for sales, accounting, and HR leads to data fragmentation, delayed reporting, and costly human error.",
    icon: AlertOctagon,
  },
  {
    title: "Complex Legacy ERP & SAP Synchronization",
    text: "Front-office CRM and field service teams cannot access real-time inventory, pricing, or customer ledgers trapped inside legacy SAP or ERP backends.",
    icon: Gauge,
  },
  {
    title: "SaaS Sprawl & Escalating Licensing TCO",
    text: "Overpaying for dozens of separate standalone software subscriptions instead of consolidating under a single cost-effective Zoho One license.",
    icon: TrendingDown,
  },
  {
    title: "Rigid Out-of-the-Box Workflows",
    text: "Standard SaaS software fails to model bespoke manufacturing approvals, distributor portals, or industry-specific field service logic.",
    icon: Sparkles,
  },
  {
    title: "Indian Statutory Tax & Compliance Overhead",
    text: "Navigating continuous GST updates, mandatory e-invoicing generation, e-way bills, and multi-entity tax reporting without manual reconciliation.",
    icon: Compass,
  },
];

const ZOHO_CAPABILITIES = [
  {
    title: "Zoho CRM & Omnichannel Sales",
    tagline: "Pipeline & Revenue Automation",
    text: "End-to-end sales pipeline automation, lead scoring, deal velocity forecasting, and omnichannel customer engagement across web, chat, and mobile.",
    href: "/services/zoho/zoho-crm",
    logo: "/icons/zoho/Zoho_CRM_Icon_-_Acceleron_Solution-removebg-preview.png",
  },
  {
    title: "Zoho Books & Financial Automation",
    tagline: "GST Compliance & Cash Flow",
    text: "Automated general ledger, accounts payable/receivable, automated bank reconciliation, and 100% compliant Indian GST e-invoicing and e-way bill generation.",
    href: "/services/zoho/zoho-books",
    logo: "/icons/zoho/Zoho_Books_Icon_-_Acceleron_Solution-removebg-preview.png",
  },
  {
    title: "Zoho HRMS (People & Payroll)",
    tagline: "Recruit-to-Retire Governance",
    text: "Centralized employee database, biometric attendance integration, shift scheduling, performance appraisals, and automated statutory Indian payroll processing.",
    href: "/services/zoho/zoho-hrms-people-and-payroll",
    logo: "/icons/zoho/Zoho_People_and_Payroll_-_Zoho_HRMS_-_Acceleron_Solutions-removebg-preview.png",
  },
  {
    title: "Zoho ERP & Zoho One Suite",
    tagline: "Unified Enterprise Operating System",
    text: "Consolidation of 45+ enterprise applications on a single database, custom low-code application development on Zoho Creator, and predictive BI via Zoho Analytics.",
    href: "/services/zoho/zoho-erp",
    logo: "/icons/zoho/Zoho_ERP_Icon_-_Acceleron_Solution-removebg-preview.png",
  },
  {
    title: "Zoho Workplace & Enterprise Mail",
    tagline: "Secure Cloud Collaboration",
    text: "Ad-free enterprise business email hosting, SPF/DKIM/DMARC threat defense, team chat (Cliq), cloud storage (WorkDrive), and endpoint security sync.",
    href: "/services/zoho/zoho-mail",
    logo: "/icons/zoho/Zoho_Mail_Icon_-_Acceleron_Solution-removebg-preview.png",
  },
];

const ZOHO_ECOSYSTEM_TABS = [
  {
    id: "sales-cx",
    tabLabel: "Sales & CX",
    fullTitle: "Sales & Customer Experience",
    icon: Users,
    summary:
      "Drive lead conversions, automate field sales, and unify customer touchpoints across digital and offline channels with real-time pipeline visibility.",
    apps: [
      "Zoho CRM",
      "Zoho Bigin",
      "Zoho SalesIQ",
      "Zoho Forms",
      "Zoho Sign",
      "Zoho Bookings",
    ],
    featured: {
      title: "Zoho CRM",
      slug: "zoho-crm",
      desc: "Unified customer relationship management to accelerate sales cycles, automate follow-ups, and track deal stages.",
      logo: "/icons/zoho/Zoho_CRM_Icon_-_Acceleron_Solution-removebg-preview.png",
    },
  },
  {
    id: "finance-accounting",
    tabLabel: "Finance & Accounting",
    fullTitle: "Finance & Statutory Accounting",
    icon: DollarSign,
    summary:
      "Streamline GST compliance, accounts payable, receivables, automated bank reconciliations, multi-currency cash flow, and tax statutory filing.",
    apps: [
      "Zoho Books",
      "Zoho Invoice",
      "Zoho Expense",
      "Zoho Billing",
      "Zoho Checkout",
    ],
    featured: {
      title: "Zoho Books",
      slug: "zoho-books",
      desc: "Smart, automated online accounting software for real-time compliance, cash flow control, and audit readiness.",
      logo: "/icons/zoho/Zoho_Books_Icon_-_Acceleron_Solution-removebg-preview.png",
    },
  },
  {
    id: "people-hr",
    tabLabel: "People & HR",
    fullTitle: "People & Workforce Operations",
    icon: Briefcase,
    summary:
      "Automate Indian and global payroll processing, biometric attendance tracking, performance management, and recruit-to-retire operations.",
    apps: [
      "Zoho People",
      "Zoho Payroll",
      "Zoho Recruit",
      "Zoho Shifts",
      "Zoho Workerly",
    ],
    featured: {
      title: "Zoho HRMS (People & Payroll)",
      slug: "zoho-hrms-people-and-payroll",
      desc: "Comprehensive HR management and automated statutory payroll for a distributed, multi-location workforce.",
      logo: "/icons/zoho/Zoho_People_and_Payroll_-_Zoho_HRMS_-_Acceleron_Solutions-removebg-preview.png",
    },
  },
  {
    id: "enterprise-erp",
    tabLabel: "Enterprise ERP (Zoho One)",
    fullTitle: "Business Process & Enterprise ERP (Zoho One)",
    icon: Layers,
    summary:
      "Connect 45+ applications on a single database with bespoke low-code workflow engineering via Zoho Creator and business intelligence dashboards.",
    apps: [
      "Zoho ERP / Zoho One",
      "Zoho Creator",
      "Zoho Analytics",
      "Zoho Flow",
      "Zoho DataPrep",
    ],
    featured: {
      title: "Zoho ERP",
      slug: "zoho-erp",
      desc: "Unified cloud ERP ecosystem connecting finance, HR, sales, and operations under one scalable platform.",
      logo: "/icons/zoho/Zoho_ERP_Icon_-_Acceleron_Solution-removebg-preview.png",
    },
  },
  {
    id: "workplace-collab",
    tabLabel: "Workplace & Collaboration",
    fullTitle: "Workplace & Secure Collaboration",
    icon: Mail,
    summary:
      "Ad-free enterprise email hosting, secure cloud document governance, team messaging, video conferencing, and endpoint security administration.",
    apps: [
      "Zoho Mail",
      "Zoho WorkDrive",
      "Zoho Cliq",
      "Zoho Meeting",
      "Zoho Projects",
      "Zoho Desk",
      "Zoho Writer",
      "Zoho Sheet",
    ],
    featured: {
      title: "Zoho Mail",
      slug: "zoho-mail",
      desc: "Secure business email hosting with zero-ad privacy, custom domains, SPF/DKIM/DMARC defense, and office collaboration.",
      logo: "/icons/zoho/Zoho_Mail_Icon_-_Acceleron_Solution-removebg-preview.png",
    },
  },
];

const INTEGRATION_MATRIX = [
  {
    category: "Core ERP & Financial Backends",
    desc: "Bi-directional master data and transactional synchronization",
    systems: ["SAP S/4HANA", "SAP ECC", "Microsoft Dynamics", "Legacy ERP Systems"],
    icon: Layers,
  },
  {
    category: "Banking & Statutory Gateways",
    desc: "Automated settlements, bank feeds, and tax filing",
    systems: ["Direct Banking APIs", "Razorpay & Stripe", "GST Portal e-Invoicing", "e-Way Bill Systems"],
    icon: CreditCard,
  },
  {
    category: "Custom Databases & REST APIs",
    desc: "Bespoke middleware and high-throughput connectors",
    systems: ["PostgreSQL & MySQL", "SQL Server", "RESTful Webhooks", "Mobile SDK Endpoints"],
    icon: Database,
  },
  {
    category: "Industrial Hardware & IoT Feeds",
    desc: "Edge telematics and shopfloor hardware connectivity",
    systems: [
      "Biometric attendance devices",
      "Telemetry & GPS units",
      "Shopfloor machinery sensors",
      "Barcode & RFID scanners",
    ],
    icon: Cpu,
  },
];

const DEPLOYMENT_LIFECYCLE = [
  {
    step: "01",
    phase: "Discover & System Blueprint",
    desc: "Workflow mapping, gap analysis, role authorization matrices, and custom integration scoping.",
    deliverable: "Architecture Blueprint & Scope Matrix",
  },
  {
    step: "02",
    phase: "Configure & Low-Code Engineering",
    desc: "Module setup, custom Creator forms, business logic automation, historical data migration, and API middleware development.",
    deliverable: "Configured Sandbox & Migration Scripts",
  },
  {
    step: "03",
    phase: "Integration & User Enablement",
    desc: "ERP connectivity, parallel payroll/accounting runs, role-based user training, and User Acceptance Testing (UAT).",
    deliverable: "Validated UAT Sign-off & SOP Documentation",
  },
  {
    step: "04",
    phase: "Go-Live & SLA Hypercare",
    desc: "Scheduled cutover, post-go-live hypercare monitoring, administrator handoff, and 24/7 SLA-backed managed AMS.",
    deliverable: "Production Handover & Continuous SLA Governance",
  },
];

const FAQS = [
  {
    q: "What is the difference between implementing individual Zoho apps vs. Zoho One / Zoho ERP?",
    a: "Single application rollouts (such as Zoho CRM or Zoho Books) address targeted departmental bottlenecks. Zoho One / Zoho ERP provides 45+ unified applications under a single license, a single database, and a single administrative console, completely eliminating software fragmentation and duplicate data entry.",
  },
  {
    q: "Can Zoho Books manage complex Indian GST statutory requirements and automated e-invoicing?",
    a: "Yes. Zoho Books natively supports multi-state GST filing, automated e-invoicing generation with instant IRN generation, e-way bill creation, multi-currency accounting, and direct bank reconciliation compliant with Indian statutory regulations.",
  },
  {
    q: "How does Acceleron synchronize Zoho applications with existing SAP or legacy ERPs?",
    a: "As certified partners in both SAP and Zoho, Acceleron engineers secure, high-throughput REST API connectors and middleware bridges that synchronize master customer data, product catalogs, sales orders, and financial journals between SAP S/4HANA and Zoho in real time without manual intervention.",
  },
  {
    q: "What is the typical deployment timeline for enterprise Zoho implementations?",
    a: "Single application deployments (e.g. Zoho CRM or Zoho Books) are typically completed in 3 to 4 weeks. Enterprise-wide Zoho One or Zoho ERP implementations, including bespoke Creator modules, data migration, and SAP integrations, are delivered within 6 to 10 weeks.",
  },
  {
    q: "What post-implementation support and AMS governance does Acceleron offer?",
    a: "Acceleron provides structured Application Maintenance Services (AMS) backed by defined SLAs, covering Level-1 to Level-3 incident resolution, user access administration, continuous workflow optimization, and periodic licensing advisory.",
  },
];

function ZohoPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [showAllChallenges, setShowAllChallenges] = useState(false);
  const [showAllCapabilities, setShowAllCapabilities] = useState(false);

  const currentTab = ZOHO_ECOSYSTEM_TABS[activeTab];

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      {/* ═══════════════════ TCS-STYLE FIXED STICKY HERO ═══════════════════ */}
      <PageHero
        badge="ZOHO ADVANCED PARTNER"
        title="Zoho Enterprise Solutions & Process Automation"
        subtitle="Acceleron combines certified Zoho Advanced expertise with Gainwell's 80-year industrial pedigree to engineer high-impact CRM pipelines, automated statutory finance, and unified Zoho One architectures integrated directly with SAP and legacy backends."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Zoho" },
        ]}
        image="/zoho/Zoho Experts - Acceleron Solutions.jpeg"
        ctaText="Consult with Our Zoho Architects"
        ctaHref="/contact#form"
        secondaryCtaText="Explore Practice Offerings"
        secondaryCtaHref="#offerings"
      />

      {/* ═══════════════════ PRACTICE CONTENT SECTIONS ═══════════════════ */}
      <div className="relative z-10 bg-background w-full">
        {/* ═══════════════════ SECTION 1: INSTITUTIONAL TRACK RECORD ═══════════════════ */}
        <section className="relative py-12 sm:py-16 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-border/70">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Practice at a Glance
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Institutional Scale &amp; Enterprise Track Record
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed">
                Empowering heavy industries, logistics providers, and multi-entity enterprises with robust process automation and certified advisory.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {ZOHO_METRICS.map((metric, idx) => (
                <Reveal key={metric.label} delay={idx * 0.05}>
                  <div className="rounded-lg border border-border/70 bg-card p-5 sm:p-6 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-mono">
                          {metric.value}
                        </span>
                        <div className="h-8 w-8 rounded-md bg-muted text-brand-red flex items-center justify-center shrink-0">
                          <metric.icon className="h-4 w-4" />
                        </div>
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-foreground mb-1">
                        {metric.label}
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {metric.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 2: STRATEGIC CLIENT CHALLENGES ═══════════════════ */}
        <section className="relative py-14 sm:py-20 border-b border-border bg-muted/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Strategic Client Challenges
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Overcoming Friction in Enterprise SaaS Adoption
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Growing enterprises encounter persistent bottlenecks when transitioning from disconnected point tools to unified cloud architectures.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {CLIENT_CHALLENGES.map((challenge, idx) => (
                <div
                  key={challenge.title}
                  className={idx >= 3 && !showAllChallenges ? "hidden md:block h-full" : "block h-full"}
                >
                  <Reveal delay={idx * 0.05} className="h-full">
                    <div className="rounded-lg border border-border/70 bg-card p-5 sm:p-6 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-mono font-medium text-brand-red">
                            CHALLENGE 0{idx + 1}
                          </span>
                          <div className="h-7 w-7 rounded-md bg-muted text-foreground/70 flex items-center justify-center">
                            <challenge.icon className="h-3.5 w-3.5" />
                          </div>
                        </div>
                        <h3 className="text-sm sm:text-base font-semibold text-foreground mb-2 leading-snug">
                          {challenge.title}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {challenge.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>

            {CLIENT_CHALLENGES.length > 3 && (
              <div className="md:hidden pt-4 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllChallenges(!showAllChallenges)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark py-1.5 px-3 rounded-md border border-brand-red/30 bg-brand-red/5 cursor-pointer"
                  aria-expanded={showAllChallenges}
                >
                  <span>
                    {showAllChallenges
                      ? "Show fewer challenges"
                      : `+ View ${CLIENT_CHALLENGES.length - 3} more challenges`}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showAllChallenges ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ═══════════════════ SECTION 3: PRACTICE CAPABILITIES ═══════════════════ */}
        <section id="offerings" className="relative py-14 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-border/70">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Practice Capabilities
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Comprehensive Zoho Enterprise Offerings
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed">
                Certified implementations engineered for high adoption, deep systems integration, and measurable business impact.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {ZOHO_CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.title}
                  className={idx >= 3 && !showAllCapabilities ? "hidden md:block h-full" : "block h-full"}
                >
                  <Reveal delay={idx * 0.05} className="h-full">
                    <div className="group rounded-lg border border-border/70 bg-card p-6 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="h-12 w-12 rounded-md bg-white p-2 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0 shadow-2xs">
                            <img
                              src={getAssetUrl(cap.logo)}
                              alt={cap.title}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <span className="text-[10px] uppercase font-mono font-medium tracking-wider text-muted-foreground">
                            Capability 0{idx + 1}
                          </span>
                        </div>

                        <div className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-red mb-1">
                          {cap.tagline}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 group-hover:text-brand-red transition-colors">
                          {cap.title}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                          {cap.text}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-border/60">
                        <Link
                          to={cap.href as any}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark transition-colors group/link"
                        >
                          <span>Explore Offering Scope</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>

            {ZOHO_CAPABILITIES.length > 3 && (
              <div className="md:hidden pt-4 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllCapabilities(!showAllCapabilities)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark py-1.5 px-3 rounded-md border border-brand-red/30 bg-brand-red/5 cursor-pointer"
                  aria-expanded={showAllCapabilities}
                >
                  <span>
                    {showAllCapabilities
                      ? "Show fewer capabilities"
                      : `+ View ${ZOHO_CAPABILITIES.length - 3} more capabilities`}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showAllCapabilities ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ═══════════════════ SECTION 4: INTERACTIVE ECOSYSTEM DIRECTORY ═══════════════════ */}
        <section className="relative py-14 sm:py-20 border-b border-border bg-muted/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Ecosystem Architecture
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Interactive Zoho Ecosystem Directory
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl mx-auto">
                  Explore interconnected business applications configured across core operational functions.
                </p>
              </Reveal>
            </div>

            {/* Tab Selector */}
            <div className="flex items-center justify-center mb-8">
              <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-lg bg-card border border-border max-w-full">
                {ZOHO_ECOSYSTEM_TABS.map((tab, idx) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      activeTab === idx
                        ? "bg-brand-red text-white shadow-2xs"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <tab.icon className="h-3.5 w-3.5" />
                    <span>{tab.tabLabel}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content Card */}
            <div className="rounded-xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs max-w-5xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="grid lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Left Column: Domain Overview & Apps */}
                  <div className="lg:col-span-7 space-y-5">
                    <div>
                      <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-brand-red mb-1.5">
                        Domain Scope
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                        {currentTab.fullTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2">
                        {currentTab.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border/70">
                      <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                        Applications Included in Domain
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {currentTab.apps.map((app) => (
                          <div
                            key={app}
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-muted/40 border border-border/60 text-xs font-medium text-foreground"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" />
                            <span className="truncate">{app}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Featured Offering Link Card */}
                  <div className="lg:col-span-5">
                    <div className="rounded-lg border border-border/80 bg-muted/20 p-5 space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-border/60">
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                          Featured Implementation
                        </span>
                        <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-sm bg-brand-red text-white">
                          Certified Lead
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-md bg-white p-2 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0 shadow-2xs">
                          <img
                            src={getAssetUrl(currentTab.featured.logo)}
                            alt={currentTab.featured.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-foreground">
                            {currentTab.featured.title}
                          </h4>
                          <p className="text-xs text-muted-foreground">Certified Architecture</p>
                        </div>
                      </div>

                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {currentTab.featured.desc}
                      </p>

                      <div className="pt-2">
                        <Link
                          to={`/services/zoho/${currentTab.featured.slug}` as any}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors"
                        >
                          <span>Explore Detail &amp; Scope</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 5: ENTERPRISE INTEGRATION MATRIX ═══════════════════ */}
        <section className="relative py-14 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Enterprise Connectivity
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Seamless Integration with Existing Systems
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Zoho does not operate in a silo. Acceleron’s custom middleware and API bridges connect your Zoho applications directly with your core enterprise IT ecosystem.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {INTEGRATION_MATRIX.map((item, idx) => (
                <Reveal key={item.category} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/70 bg-card p-5 sm:p-6 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between">
                    <div>
                      <div className="h-9 w-9 rounded-md bg-muted text-brand-red flex items-center justify-center mb-4">
                        <item.icon className="h-4.5 w-4.5" />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-foreground mb-1">
                        {item.category}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                        {item.desc}
                      </p>

                      <div className="space-y-1.5 border-t border-border/60 pt-3">
                        {item.systems.map((sys) => (
                          <div key={sys} className="flex items-center gap-2 text-xs text-foreground/85 font-medium">
                            <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0" />
                            <span>{sys}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 6: IMPLEMENTATION LIFECYCLE ═══════════════════ */}
        <section className="relative py-14 sm:py-20 border-b border-border bg-muted/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Delivery Framework
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Structured 4-Phase Deployment Lifecycle
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  A disciplined enterprise rollout model designed for rapid time-to-value, zero business interruption, and high user adoption.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {DEPLOYMENT_LIFECYCLE.map((step, idx) => (
                <Reveal key={step.step} delay={idx * 0.05} className="h-full">
                  <div className="relative rounded-lg border border-border/70 bg-card p-5 sm:p-6 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl font-bold font-mono text-brand-red">
                          {step.step}
                        </span>
                        <span className="text-[10px] font-mono uppercase text-muted-foreground/60">
                          Phase 0{idx + 1}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-2 leading-snug">
                        {step.phase}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                        {step.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border/60">
                      <div className="text-[10px] font-mono text-muted-foreground uppercase">
                        Deliverable
                      </div>
                      <div className="text-xs font-medium text-foreground mt-0.5">
                        {step.deliverable}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 7: FREQUENTLY ASKED QUESTIONS ═══════════════════ */}
        <section className="relative py-14 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-14">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Advisory &amp; FAQ
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                  Frequently Asked Questions
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Key considerations for enterprise Zoho adoption, licensing optimization, and systems integration.
                </p>
              </Reveal>
            </div>

            <Reveal>
              <Accordion type="single" collapsible className="w-full space-y-3">
                {FAQS.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="rounded-lg border border-border/70 bg-card px-5 data-[state=open]:border-slate-400 dark:data-[state=open]:border-slate-600 transition-colors shadow-2xs"
                  >
                    <AccordionTrigger className="text-sm sm:text-base font-semibold text-foreground hover:no-underline py-4 text-left">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-4 pt-1 border-t border-border/50">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* ═══════════════════ SECTION 8: EXECUTIVE CONSULTATION PANEL ═══════════════════ */}
        <section className="relative py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal>
              <div className="rounded-xl border border-border bg-card p-8 sm:p-12 text-center shadow-xs">
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-3">
                  Initiate Engagement
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-3">
                  Schedule an Enterprise Zoho Architecture Session
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
                  Engage directly with our certified Zoho Advanced Practice architects to assess your application ecosystem, optimize license tiers, and design custom SAP integration pipelines.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to="/contact"
                    hash="form"
                    className="inline-flex items-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors"
                  >
                    <span>Schedule Architecture Session</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="mailto:enquiry@acceleronsolutions.io"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background hover:bg-muted px-5 py-2.5 text-xs sm:text-sm font-semibold text-foreground transition-colors"
                  >
                    <Mail className="h-4 w-4 text-brand-red" />
                    <span>enquiry@acceleronsolutions.io</span>
                  </a>
                </div>

                <div className="pt-6 mt-6 border-t border-border/70 flex flex-wrap items-center justify-center gap-6 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  <span>Gainwell Lineage</span>
                  <span>•</span>
                  <span>Zoho Advanced Partner</span>
                  <span>•</span>
                  <span>Direct Dial: +91 33 3534 6222</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </main>
  );
}

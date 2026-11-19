import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Wrench,
  Layers,
  Truck,
  Activity,
  Boxes,
  Users,
  Clock,
  HeartHandshake,
  Target,
  ShoppingBag,
  Gift,
  FileBadge,
  Compass,
  FileCheck2,
  Landmark,
  Brain,
  FolderLock,
  Factory,
  Zap,
  Workflow,
  Mail,
  Phone,
  Building2,
  ChevronRight,
} from "lucide-react";
import { Reveal } from "../../components/ui/Animations";
import { PageHero } from "../../components/ui/PageHero";
import { ProductCardIcon } from "../../components/products/ProductIcon";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      {
        title:
          "Enterprise Products & Proprietary IP Portfolio | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Explore Acceleron's 20 purpose-built digital enterprise platforms across Industrial Solutions, People Solutions, CX Solutions, and Office Digitization.",
      },
    ],
  }),
  component: ProductsHub,
});

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  overview: string;
  features: string[];
  href: string;
  icon: any;
  iconImage?: string;
  gradient: string;
}

export interface ProductCategory {
  id: string;
  anchorId: string;
  landingHref: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  icon: any;
  gradient: string;
  products: ProductItem[];
}

const PRODUCT_METRICS = [
  {
    value: "20 Platforms",
    label: "Proprietary Software Solutions",
    desc: "Purpose-built platforms across heavy industrial, shop-floor, workforce, and finance operations.",
    icon: Layers,
  },
  {
    value: "80+ Years",
    label: "Gainwell Industrial Pedigree",
    desc: "Battle-tested across high-scale mining, discrete manufacturing, and heavy machinery fleets.",
    icon: Factory,
  },
  {
    value: "100% Sync",
    label: "Seamless ERP Integration",
    desc: "Certified connectors for SAP S/4HANA, ECC, Zoho, and enterprise database systems.",
    icon: Workflow,
  },
  {
    value: "Weeks to Live",
    label: "Accelerated Deployment",
    desc: "Modular cloud-native microservice architecture delivering immediate operational ROI.",
    icon: Zap,
  },
];

const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "industrial-solutions",
    anchorId: "industrial-solutions",
    landingHref: "/products/industrial-solutions",
    title: "Industrial Solutions",
    subtitle: "Plant Maintenance, In-Plant Flow & Quality Governance",
    badge: "INDUSTRIAL SOLUTIONS",
    description:
      "Purpose-engineered applications designed to uphold international manufacturing standards, streamline maintenance operations, synchronize in-plant material flow, and ensure fleet safety.",
    icon: Factory,
    gradient: "from-blue-600 to-indigo-700",
    products: [
      {
        id: "qms",
        name: "QMS - Quality Management System",
        subtitle: "Enterprise Quality Governance & ISO Compliance",
        badge: "Quality Governance",
        overview:
          "Standardized operating procedures, automated audit tracking, incoming supplier QA scorecards, and closed-loop CAPA workflows.",
        features: [
          "Standard Operating Procedures (SOPs) digital repository",
          "Automated audit scheduling & CAPA remediation workflows",
          "Supplier incoming QA inspection protocols & ISO readiness",
        ],
        href: "/products/qms",
        icon: Layers,
        gradient: "from-fuchsia-600 to-purple-700",
      },
      {
        id: "woms",
        name: "Work Order Management System (WOMS)",
        subtitle: "Field Technician Dispatch & Maintenance Tracking",
        badge: "Work Order System",
        overview:
          "Automated maintenance ticketing, intelligent technician skill matching, real-time spare parts ERP integration, and SLA adherence tracking.",
        features: [
          "Automated service ticketing via web, mobile & IoT triggers",
          "Skill, proximity & certification-based technician dispatch",
          "Real-time spare parts ERP inventory allocation & MTTR tracking",
        ],
        href: "/products/woms",
        icon: Wrench,
        gradient: "from-blue-600 to-indigo-700",
      },
      {
        id: "inplant-logistics",
        name: "Inplant Logistics",
        subtitle: "Shop-Floor Material & Fleet Flow Optimization",
        badge: "Internal Logistics",
        overview:
          "Internal material handling optimization, warehouse bin tracking, line-side JIT/JIS replenishment, and forklift/AGV fleet tracking.",
        features: [
          "Intelligent route planning & congestion reduction for AGVs",
          "Line-side replenishment (JIT / JIS) to prevent line starvation",
          "Direct integration with SAP ERP and plant MES systems",
        ],
        href: "/products/inplant-logistics",
        icon: Truck,
        gradient: "from-emerald-600 to-teal-700",
      },
      {
        id: "tyre-health",
        name: "Tyre Health Management",
        subtitle: "Fleet Telematics & Lifecycle Cost Optimization",
        badge: "Fleet Telematics",
        overview:
          "Continuous wireless TPMS telematics, tread depth wear analytics, thermal alerts, and lifecycle Cost-Per-Hour (CPH) tracking.",
        features: [
          "Real-time wireless pressure & temperature TPMS sensors",
          "Digital tread wear profiling & alignment anomaly detection",
          "Comprehensive Cost-Per-Hour (CPH) lifecycle tracking",
        ],
        href: "/products/tyre-health",
        icon: Activity,
        gradient: "from-cyan-600 to-blue-700",
      },
      {
        id: "cwms",
        name: "Contractor Workforce Management (CWMS)",
        subtitle: "Statutory Labor Compliance & Gate Interlock",
        badge: "Contractor Workforce",
        overview:
          "Centralized contractor lifecycle management, statutory labor law compliance, biometric gate access control, and wage billing validation.",
        features: [
          "Digital contractor onboarding & statutory PF/ESI checks",
          "Biometric & RFID turnstiles linked to valid safety permits",
          "Reconciliation of vendor invoices against muster records",
        ],
        href: "/products/cwms",
        icon: Boxes,
        gradient: "from-teal-600 to-cyan-700",
      },
    ],
  },
  {
    id: "people-solutions",
    anchorId: "people-solutions",
    landingHref: "/products/people-solutions",
    title: "People Solutions",
    subtitle: "Labour Scheduling, Safety Governance & Performance Appraisal",
    badge: "PEOPLE SOLUTIONS",
    description:
      "Digital workforce platforms designed to maximize frontline productivity, instill a proactive zero-harm safety culture, automate attendance, and align employee growth.",
    icon: Users,
    gradient: "from-teal-600 to-emerald-700",
    products: [
      {
        id: "workforce-management",
        name: "Workforce Management",
        subtitle: "Labour Deployment & Rotational Rostering",
        badge: "Shift & Rostering",
        overview:
          "Automated rotational shift scheduling, task and activity allocation, labour utilization analytics, and frontline mobile access.",
        features: [
          "Dynamic algorithmic shift planning matching production schedules",
          "Real-time labour utilization dashboards & overtime alerts",
          "Frontline mobile portal for shift swaps & leave requests",
        ],
        href: "/products/workforce-management",
        icon: Users,
        gradient: "from-blue-600 to-cyan-700",
      },
      {
        id: "suraksha",
        name: "Suraksha EHS Platform",
        subtitle: "Zero-Harm Safety, Near-Miss & Incident Governance",
        badge: "Safety & EHS",
        overview:
          "Comprehensive environmental health and safety platform with incident reporting, digital near-miss logging, and automated CAPA tracking.",
        features: [
          "Mobile photo/video incident capture with GPS geotagging",
          "Automated root-cause analysis & CAPA assignment workflows",
          "Digital Permit-to-Work (PTW) with multi-level safety sign-offs",
        ],
        href: "/products/suraksha",
        icon: ShieldCheck,
        gradient: "from-teal-600 to-emerald-700",
      },
      {
        id: "attendance-management",
        name: "Attendance Management",
        subtitle: "Touchless Biometrics, Geofencing & Shift Roster",
        badge: "Time & Attendance",
        overview:
          "Enterprise time and attendance system integrating facial recognition, geofenced mobile clock-ins, shift roasters, and automated payroll sync.",
        features: [
          "Touchless facial recognition & GPS-geofenced mobile punches",
          "Automated overtime, late-in & early-out rule calculations",
          "Seamless bi-directional sync with SAP SuccessFactors & HRMS",
        ],
        href: "/products/attendance-management",
        icon: Clock,
        gradient: "from-indigo-600 to-blue-700",
      },
      {
        id: "appraisal-management",
        name: "Appraisal Management",
        subtitle: "360-Degree Reviews, OKRs & Performance Tracking",
        badge: "Performance & OKRs",
        overview:
          "Performance appraisal framework supporting continuous feedback cycles, OKR goal alignment, self-evaluations, and calibration matrices.",
        features: [
          "Configurable review cycles (quarterly OKRs, annual reviews)",
          "Multi-rater 360-degree feedback with anonymous peer reviews",
          "Bell-curve calibration and merit-salary recommendation tools",
        ],
        href: "/products/appraisal-management",
        icon: Target,
        gradient: "from-purple-600 to-pink-700",
      },
      {
        id: "yogdaan",
        name: "Yogdaan - Employee Engagement & CSR",
        subtitle: "CSR Initiatives, Volunteerism & Community Impact",
        badge: "CSR & Engagement",
        overview:
          "Platform connecting employees to corporate social responsibility (CSR) initiatives, volunteer drives, social recognition, and wellness challenges.",
        features: [
          "Corporate volunteering event coordination & attendance tracking",
          "Peer-to-peer recognition points redeemable for charitable causes",
          "ESG compliance metric reporting for sustainability scorecards",
        ],
        href: "/products/yogdaan",
        icon: HeartHandshake,
        gradient: "from-rose-600 to-red-700",
      },
    ],
  },
  {
    id: "cx-solutions",
    anchorId: "cx-solutions",
    landingHref: "/products/cx-solutions",
    title: "CX Solutions",
    subtitle: "Field Service, Customer Loyalty, Warranty & Sales CRM",
    badge: "CX SOLUTIONS",
    description:
      "Customer-centric software platforms engineered to accelerate post-sales service, deepen channel partner loyalty, streamline commercial retail, and track warranty claims.",
    icon: ShoppingBag,
    gradient: "from-amber-600 to-orange-700",
    products: [
      {
        id: "ifms",
        name: "iFMS - Intelligent Field Management",
        subtitle: "Field Service Automation, GPS Route & Job Tracking",
        badge: "Field Service",
        overview:
          "Field service management suite featuring GPS technician tracking, automated ticket dispatch, digital job cards, and customer signature capture.",
        features: [
          "Live GPS technician location & route optimization engine",
          "Offline-capable mobile job cards with photo attachment",
          "Automated customer feedback collection & digital e-signatures",
        ],
        href: "/products/ifms",
        icon: Truck,
        gradient: "from-amber-600 to-orange-700",
      },
      {
        id: "vanijya",
        name: "Vanijya POS & Retail Suite",
        subtitle: "Commercial Billing, Retail Inventory & GST Invoicing",
        badge: "Retail & POS",
        overview:
          "High-speed point-of-sale and retail billing software with multi-store inventory sync, statutory GST e-invoicing, and barcode scanning.",
        features: [
          "Rapid-checkout POS counter interface with barcode scanning",
          "Real-time multi-branch inventory tracking & auto-reorder points",
          "Automated GST e-invoice and e-way bill generation",
        ],
        href: "/products/vanijya",
        icon: ShoppingBag,
        gradient: "from-indigo-600 to-blue-700",
      },
      {
        id: "samriddhi",
        name: "Samriddhi Loyalty Platform",
        subtitle: "Channel Partner Rewards, Tier Milestones & QR Loyalty",
        badge: "Channel Loyalty",
        overview:
          "Channel partner and customer loyalty platform featuring instant QR-code scan rewards, tier milestone bonuses, and automated digital payouts.",
        features: [
          "Unique tamper-evident QR code product labeling & scanning",
          "Tiered incentive structures with automated points calculation",
          "Direct UPI and bank transfer cash rewards for influencers",
        ],
        href: "/products/samriddhi",
        icon: Gift,
        gradient: "from-emerald-600 to-teal-700",
      },
      {
        id: "warranty-management",
        name: "Warranty Management System",
        subtitle: "Claims Verification, Replacement SLA & Defect Logs",
        badge: "Warranty Claims",
        overview:
          "End-to-end warranty lifecycle management, automated serial number validation, claim adjudication rules, and dealer credit note generation.",
        features: [
          "Serial number and barcode-based warranty period verification",
          "Rule-based claim approval engine minimizing warranty leakage",
          "Automated replacement parts dispatch & scrap verification",
        ],
        href: "/products/warranty-management",
        icon: FileBadge,
        gradient: "from-teal-600 to-cyan-700",
      },
      {
        id: "salesorbit",
        name: "SalesOrbit Enterprise CRM",
        subtitle: "Intelligent Sales Pipeline & CRM Platform",
        badge: "Enterprise CRM",
        overview:
          "Advanced sales automation and CRM platform for industrial solutions, tender bidding, opportunity stages, and revenue forecasting.",
        features: [
          "Centralized opportunity management with stage milestones",
          "Predictive sales forecasting & win/loss ratio analytics",
          "Mobile sales CRM for territory field representatives",
        ],
        href: "/products/salesorbit",
        icon: Compass,
        gradient: "from-rose-600 to-pink-700",
      },
    ],
  },
  {
    id: "office-digitization",
    anchorId: "office-digitization",
    landingHref: "/products/office-digitization",
    title: "Office Digitization",
    subtitle: "Enterprise Approvals, Treasury, AI & Supplier Portals",
    badge: "OFFICE DIGITIZATION",
    description:
      "Modern digital office platforms designed to automate administrative approvals, govern multi-bank treasury, apply cognitive AI, and synchronize vendor supply chains.",
    icon: Building2,
    gradient: "from-purple-600 to-indigo-700",
    products: [
      {
        id: "approval-management",
        name: "Approval Management System",
        subtitle: "Enterprise Workflows & Delegation Sign-offs",
        badge: "Workflow Approvals",
        overview:
          "Dynamic approval hierarchies, mobile and web sign-offs, bottleneck SLA tracking, and audit-ready governance.",
        features: [
          "Dynamic multi-tier workflow designer based on capex limits",
          "One-click mobile & web executive approvals with comments",
          "Automated SLA tracking, reminders & escalation countdowns",
        ],
        href: "/products/approval-management",
        icon: FileCheck2,
        gradient: "from-blue-600 to-indigo-700",
      },
      {
        id: "treasury-management",
        name: "Treasury Management System",
        subtitle: "Liquidity & Multi-Bank Cash Flow Governance",
        badge: "Treasury & Cash Flow",
        overview:
          "Multi-bank cash visibility, automated statement reconciliation, predictive cash flow forecasting, and risk exposure governance.",
        features: [
          "Real-time aggregation across multi-bank cash positions",
          "Automated statement matching eliminating spreadsheets",
          "Predictive 30/60/90-day liquidity and cash flow models",
        ],
        href: "/products/treasury-management",
        icon: Landmark,
        gradient: "from-emerald-600 to-teal-700",
      },
      {
        id: "acceledge-ai",
        name: "AccelEdge.ai",
        subtitle: "Intelligent Automation & Cognitive Framework",
        badge: "Cognitive AI",
        overview:
          "Combines computer vision IDP, predictive operational analytics, conversational enterprise assistants, and process mining.",
        features: [
          "Intelligent document processing (IDP) for invoices & contracts",
          "Predictive machine learning models for equipment telemetry",
          "Cognitive enterprise assistants grounded on company SOPs",
        ],
        href: "/products/acceledge-ai",
        icon: Brain,
        gradient: "from-purple-600 to-fuchsia-700",
      },
      {
        id: "edms",
        name: "E-Document Management System (EDMS)",
        subtitle: "Secure Digital Archiving & OCR Retrieval",
        badge: "Document Archiving",
        overview:
          "Centralized cloud document repository, full-text OCR indexing, version control, and regulatory compliance archiving.",
        features: [
          "Secure encrypted vault for engineering drawings & contracts",
          "Instant full-text OCR search across millions of pages",
          "Strict check-in/check-out version control & audit trails",
        ],
        href: "/products/edms",
        icon: FolderLock,
        gradient: "from-cyan-600 to-blue-700",
      },
      {
        id: "supplier-portal",
        name: "Supplier Portal",
        subtitle: "Collaborative Vendor Management & Order Tracking",
        badge: "Vendor Collaboration",
        overview:
          "Centralized B2B vendor collaboration for digital purchase orders, self-service e-invoicing, delivery tracking, and performance scorecards.",
        features: [
          "Digital PO acknowledgment, revision tracking & ASNs",
          "Self-service e-invoicing with automated 3-way matching",
          "Objective supplier delivery and quality performance ratings",
        ],
        href: "/products/supplier-portal",
        icon: Boxes,
        gradient: "from-amber-600 to-orange-700",
      },
    ],
  },
];

const DIFFERENTIATORS = [
  {
    title: "Industrial Field-Tested",
    desc: "Built and battle-tested across Gainwell Group's heavy engineering, mining, and manufacturing operating environments.",
    icon: Factory,
  },
  {
    title: "Rapid Time-to-Value",
    desc: "Modular cloud-native architectures allow go-live in weeks rather than multi-year custom build cycles.",
    icon: Zap,
  },
  {
    title: "Deep ERP Connectivity",
    desc: "Pre-built integration connectors for SAP S/4HANA, ECC, Zoho, and enterprise legacy databases.",
    icon: Workflow,
  },
];

const FAQS = [
  {
    q: "Can Acceleron’s products be customized for our specific company workflows?",
    a: "Yes. All Acceleron products feature modular microservice architectures that can be configured to match your internal business rules, delegation matrices, and industry compliance mandates.",
  },
  {
    q: "Are these products available on a cloud/SaaS model or on-premise?",
    a: "Our products support flexible deployment models including dedicated cloud SaaS (AWS/Azure), private cloud infrastructure, and air-gapped on-premise hosting for sensitive plant operations.",
  },
  {
    q: "How do products like WOMS, iFMS, and Supplier Portal integrate with our ERP?",
    a: "We provide pre-built REST API middleware and certified connectors that automatically sync work orders, inventory, purchase orders, and invoices in real time with SAP, Oracle, and other ERP cores.",
  },
  {
    q: "How does Acceleron ensure security and statutory compliance?",
    a: "Our applications adhere to bank-grade encryption (TLS 1.3 / AES-256), ISO 27001 data protection protocols, role-based access control (RBAC), and full compliance with national tax, labour, and safety mandates.",
  },
];

function ProductsHub() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* ═══════════════════ FIXED CURTAIN HERO BANNER ═══════════════════ */}
      <PageHero
        badge="PROPRIETARY ENTERPRISE IP &amp; INDUSTRY PLATFORMS"
        title="Purpose-Built Industrial Platforms Engineered for Operational Scale"
        subtitle="Explore Acceleron's comprehensive portfolio of 20 digital enterprise solutions organized across Industrial Solutions, People Solutions, Customer Experience, and Office Digitization. Engineered to solve concrete operational bottlenecks and deliver immediate bottom-line P&L value."
        breadcrumbs={[{ label: "Products" }]}
        image="/products/Industrial Solutions - Acceleron Solutions.png"
        ctaText="Explore Product Directory"
        ctaHref="#directory"
        secondaryCtaText="Request Solution Demo"
        secondaryCtaHref="/contact#form"
      />

      {/* ═══════════════════ CONTINUOUS CURTAIN SHEET ═══════════════════ */}
      <div className="relative z-10 bg-background w-full">
        {/* ═══════════════════ SECTION 1: KEY METRICS ═══════════════════ */}
        <section className="relative bg-background py-10 sm:py-14 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-border/60 gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-1">
                  Proprietary IP Track Record
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Key Metrics Driving Enterprise Impact
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                Field-tested across heavy manufacturing, logistics, and multi-entity commercial operations.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {PRODUCT_METRICS.map((metric, idx) => (
                <Reveal key={metric.label} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/80 bg-card p-5 sm:p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="h-8 w-8 rounded-md bg-muted text-foreground flex items-center justify-center">
                          <metric.icon className="h-4 w-4" />
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase">
                          Standard
                        </span>
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-1">
                        {metric.value}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-foreground mb-1.5 leading-snug">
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

        {/* ═══════════════════ SECTION 2: 4 SPECIALIZED LANDING HUBS ═══════════════════ */}
        <section className="relative py-12 sm:py-16 bg-muted/20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Specialized Product Landing Hubs
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Explore Our 4 Product Ecosystems
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto">
                  Each solution ecosystem features a dedicated master landing page detailing architectural pillars, industry sector applications, and integrated sub-platforms.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {PRODUCT_CATEGORIES.map((cat, cIdx) => (
                <Reveal key={cat.id} delay={cIdx * 0.05} className="h-full">
                  <Link
                    to={cat.landingHref as any}
                    className="group rounded-lg border border-border/80 bg-card p-5 sm:p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs block"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/60">
                        <div className="h-9 w-9 rounded-md bg-muted text-foreground flex items-center justify-center group-hover:text-brand-red transition-colors">
                          <cat.icon className="h-4 w-4" />
                        </div>
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-brand-red">
                          Hub Landing
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-foreground mb-1 group-hover:text-brand-red transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                        {cat.subtitle}
                      </p>

                      <div className="text-[11px] space-y-1.5 pt-3 border-t border-border/60">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                          Includes 5 Platforms:
                        </div>
                        {cat.products.map((p) => (
                          <div
                            key={p.name}
                            className="truncate text-foreground/80 group-hover:text-foreground transition-colors flex items-center gap-1.5"
                          >
                            <span className="h-1 w-1 rounded-full bg-brand-red shrink-0" />
                            <span className="truncate">{p.name.split(" - ")[0]}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-brand-red group-hover:text-brand-red-dark transition-colors">
                      <span>Open Dedicated Hub</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 3: DIRECTORY MATRIX ═══════════════════ */}
        <section
          id="directory"
          className="relative py-12 sm:py-20 border-b border-border"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 pb-4 border-b border-border/60 gap-4">
              <div>
                <Reveal>
                  <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-1">
                    Complete Product Matrix
                  </div>
                </Reveal>
                <Reveal delay={0.05}>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                    Direct Navigation by Solution Category
                  </h2>
                </Reveal>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                Select any of our 20 proprietary enterprise solutions below to view dedicated architecture deep-dives, functional modules, and operational workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {PRODUCT_CATEGORIES.map((cat, idx) => (
                <Reveal key={cat.id} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/80 bg-card p-5 sm:p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-border/60">
                        <span className="text-[11px] font-mono font-semibold uppercase text-brand-red">
                          {cat.title}
                        </span>
                        <div className="h-7 w-7 rounded-md bg-muted text-foreground flex items-center justify-center">
                          <cat.icon className="h-3.5 w-3.5" />
                        </div>
                      </div>

                      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1">{cat.title}</h3>
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                        {cat.subtitle}
                      </p>

                      <div className="space-y-1 pt-2 border-t border-border/60">
                        {cat.products.map((p) => (
                          <Link
                            key={p.id}
                            to={p.href as any}
                            className="group flex items-center justify-between rounded-md px-2 py-1.5 text-xs text-foreground/80 hover:text-brand-red hover:bg-muted/50 transition-colors"
                          >
                            <span className="truncate pr-2">{p.name.split(" - ")[0]}</span>
                            <ChevronRight className="h-3 w-3 text-muted-foreground/60 group-hover:text-brand-red group-hover:translate-x-0.5 transition-transform shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 mt-3 border-t border-border/60 flex items-center justify-between">
                      <Link
                        to={cat.landingHref as any}
                        className="text-xs font-semibold text-brand-red hover:text-brand-red-dark transition-colors inline-flex items-center gap-1"
                      >
                        <span>Hub Page</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                      <a
                        href={`#${cat.anchorId}`}
                        className="text-[11px] text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-0.5"
                      >
                        <span>View Details</span>
                        <ChevronRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 4: 4 DEDICATED CATEGORY DEEP-DIVES ═══════════════════ */}
        {PRODUCT_CATEGORIES.map((cat, catIdx) => (
          <section
            key={cat.id}
            id={cat.anchorId}
            className={`relative py-12 sm:py-20 border-b border-border ${
              catIdx % 2 === 1 ? "bg-muted/15" : "bg-background"
            }`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <Reveal>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 pb-4 border-b border-border/60 gap-4">
                  <div className="max-w-3xl space-y-2">
                    <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold">
                      {cat.badge}
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                      {cat.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <Link
                      to={cat.landingHref as any}
                      className="rounded-md border border-border bg-card hover:bg-muted text-foreground px-3.5 py-1.5 text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Explore Dedicated Hub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/contact"
                      hash="form"
                      className="rounded-md bg-brand-red hover:bg-brand-red-dark text-white px-3.5 py-1.5 text-xs font-semibold transition-colors"
                    >
                      Schedule Demo
                    </Link>
                  </div>
                </div>
              </Reveal>

              {/* 5 Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {cat.products.map((prod, pIdx) => (
                  <Reveal key={prod.id} delay={pIdx * 0.05} className="h-full">
                    <div className="group rounded-lg border border-border/80 bg-card p-5 sm:p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-border/60">
                          <ProductCardIcon
                            href={prod.href}
                            name={prod.name}
                            FallbackIcon={prod.icon}
                            gradient={prod.gradient}
                            iconImage={prod.iconImage}
                          />
                          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground bg-muted px-2 py-0.5 rounded border border-border/60 truncate">
                            {prod.badge}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-foreground mb-1 group-hover:text-brand-red transition-colors">
                          {prod.name}
                        </h3>
                        <div className="text-xs font-medium text-brand-red mb-3">
                          {prod.subtitle}
                        </div>

                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                          {prod.overview}
                        </p>

                        <div className="space-y-1.5 pt-3 border-t border-border/60 mb-4">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                            Core Capabilities
                          </div>
                          {prod.features.map((feat, fIdx) => (
                            <div
                              key={fIdx}
                              className="flex items-start gap-2 text-xs text-foreground/85"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-border/60 flex items-center justify-between">
                        <Link
                          to={prod.href as any}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark transition-colors"
                        >
                          <span>Explore Solution &amp; Demo</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase">
                          Acceleron IP
                        </span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* ═══════════════════ SECTION 5: WHY ACCELERON PROPRIETARY IP ═══════════════════ */}
        <section className="relative py-12 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Architectural Foundation
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Why Enterprise Leaders Partner with Acceleron
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Solving mission-critical operational bottlenecks with modular software frameworks built on Gainwell Group’s 80+ years of industrial leadership.
                </p>
              </Reveal>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {DIFFERENTIATORS.map((diff, idx) => (
                <Reveal key={diff.title} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/80 bg-card p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/60">
                        <div className="h-8 w-8 rounded-md bg-muted text-foreground flex items-center justify-center">
                          <diff.icon className="h-4 w-4" />
                        </div>
                        <span className="text-xs font-mono font-semibold text-muted-foreground">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-foreground mb-2">
                        {diff.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {diff.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 6: FREQUENTLY ASKED QUESTIONS ═══════════════════ */}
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
                  Key considerations regarding deployment models, customization, and enterprise ERP integration.
                </p>
              </Reveal>
            </div>

            <Reveal>
              <Accordion type="single" collapsible className="w-full space-y-3">
                {FAQS.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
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

        {/* ═══════════════════ SECTION 7: EXECUTIVE CONSULTATION PANEL ═══════════════════ */}
        <section className="relative py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal>
              <div className="rounded-xl border border-border bg-card p-8 sm:p-12 text-center shadow-xs">
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-3">
                  Initiate Engagement
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-3">
                  Ready to Deploy Acceleron’s Proprietary Platforms?
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
                  Schedule an architecture consultation with our product specialists and enterprise solution architects to map our digital platforms to your operational goals.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to="/contact"
                    hash="form"
                    className="inline-flex items-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors"
                  >
                    <span>Request Product Demo</span>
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
                  <span>20 Proprietary Platforms</span>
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

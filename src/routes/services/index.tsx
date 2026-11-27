import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Database,
  Code2,
  Server,
  Blocks,
  Cpu,
  Zap,
  Activity,
  Briefcase,
  Building2,
  MapPin,
  Mail,
  Phone,
  Clock,
  ChevronRight,
  Award,
  Users,
  Compass,
  FileCheck2,
  Lock,
  Headphones,
  Globe,
  Search,
  X,
  SlidersHorizontal,
} from "lucide-react";
import { Reveal } from "../../components/ui/Animations";
import { PageHero } from "../../components/ui/PageHero";
import { ZohoLogo } from "../../components/ui/Icons";
import { getAssetUrl } from "../../lib/assets";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      {
        title: "Enterprise Practices & Consulting Services | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Comprehensive enterprise technology practices: SAP S/4HANA transformation, custom software & AI engineering, Zoho ecosystem deployments, and ManageEngine unified IT infrastructure governance.",
      },
    ],
  }),
  component: ServicesHub,
});

export interface CapabilityCard {
  title: string;
  subtitle: string;
  badge: string;
  desc: string;
  features: string[];
  href: string;
  icon: any;
  logoImage?: string;
}

export interface PracticeSection {
  id: string;
  anchorId: string;
  title: string;
  badge: string;
  overview: string;
  hubUrl: string;
  icon: any;
  gradient: string;
  img?: string;
  logoImg?: string;
  useZohoLogo?: boolean;
  tags: string[];
  capabilities: CapabilityCard[];
}

const SERVICES_METRICS = [
  {
    value: "4 CoEs",
    label: "Enterprise Centers of Excellence",
    desc: "Dedicated practices spanning SAP ERP, Custom Software & AI, Zoho, and ManageEngine.",
    icon: Layers,
  },
  {
    value: "21 Solutions",
    label: "Core Enterprise Capabilities",
    desc: "From full-lifecycle greenfield ERP implementations to 24/7 SLA-governed managed services.",
    icon: CheckCircle2,
  },
  {
    value: "99.98%",
    label: "Mission-Critical SLA Uptime",
    desc: "Sub-15 minute P1 response times backed by ITIL governance and certified engineers.",
    icon: ShieldCheck,
  },
  {
    value: "24/7 Support",
    label: "Global Delivery Network",
    desc: "Follow-the-sun monitoring across Kolkata Global HQ, Delhi NCR, USA, and APAC.",
    icon: Globe,
  },
];

const PRACTICES: PracticeSection[] = [
  {
    id: "sap",
    anchorId: "sap",
    title: "SAP Practice",
    badge: "ENTERPRISE ERP & S/4HANA TRANSFORMATION",
    overview:
      "End-to-end SAP consulting — from S/4HANA transformation and RISE with SAP to 24/7 managed application services and clean-core BTP cloud modernization.",
    hubUrl: "/services/sap",
    icon: Database,
    gradient: "from-blue-600 via-indigo-600 to-purple-600",
    img: "/services/sap-hub-cover.webp",
    tags: ["S/4HANA Migration", "RISE with SAP", "SAP AMS 24/7", "BTP Clean Core", "Integration Suite"],
    capabilities: [
      {
        title: "SAP AMS",
        subtitle: "Application Management Services",
        badge: "24/7 Managed Services",
        desc: "Transition from reactive troubleshooting to SLA-backed continuous SAP system optimization, Basis hygiene, and functional module support.",
        features: [
          "24/7 L1-L4 incident & ticket governance with strict SLAs",
          "Continuous Basis health monitoring & background job tuning",
          "Routine Support Package Stacks (SPS) & legal patch application",
        ],
        href: "/services/sap/sap-ams",
        icon: Headphones,
        logoImage: "/icons/sap/SAP_AMS__1_-removebg-preview.png",
      },
      {
        title: "SAP S/4HANA Implementation",
        subtitle: "Enterprise Digital Core Transition",
        badge: "Next-Gen ERP",
        desc: "Full-lifecycle Greenfield, Brownfield, or Selective Data Transition to SAP S/4HANA with industry-specific best practice templates.",
        features: [
          "Pre-configured industry templates for manufacturing & EPC",
          "Automated custom code remediation (SPAU/SPDD adjustments)",
          "Accelerated cutover planning with zero operational disruption",
        ],
        href: "/services/sap/sap-s-4hana-implementation",
        icon: Database,
        logoImage: "/icons/sap/SAP_S4HNA-removebg-preview.png",
      },
      {
        title: "SAP Integration",
        subtitle: "CPI, PI/PO & BAPI Orchestration",
        badge: "Seamless Connectivity",
        desc: "Secure API orchestration connecting SAP with legacy systems, shop-floor PLCs, bank gateways, and modern cloud applications.",
        features: [
          "SAP Integration Suite (CPI) & PI/PO microservices",
          "Direct RFC, BAPI, and OData REST API connectors",
          "Encrypted payload transmission & tokenized OAuth governance",
        ],
        href: "/services/sap/sap-integration",
        icon: Zap,
        logoImage: "/icons/sap/SAP_Integration_to_Cloud-removebg-preview.png",
      },
      {
        title: "RISE with S/4HANA Implementation",
        subtitle: "Business Transformation as a Service",
        badge: "Cloud Transformation",
        desc: "Holistic modernization combining S/4HANA Cloud, Business Process Intelligence (Signavio), and hyperscaler hosting under one unified SLA.",
        features: [
          "Business Process Intelligence & Signavio workflow optimization",
          "Single-contract cloud infrastructure on AWS, Azure, or GCP",
          "Clean-core extensibility ensuring seamless future updates",
        ],
        href: "/services/sap/rise-with-s-4hana-implementation",
        icon: Layers,
        logoImage: "/icons/sap/RISE_with_SAP_s4_HANA-removebg-preview.png",
      },
      {
        title: "SAP Migration to Cloud",
        subtitle: "Hyperscaler Migration & Modernization",
        badge: "Zero-Downtime Migration",
        desc: "Structured migration of on-premise ECC and S/4HANA landscapes to leading cloud providers with certified SAP on Cloud architectures.",
        features: [
          "Near-Zero Downtime (NZDT) data replication methodologies",
          "Right-sized hyperscaler sizing for compute, RAM, and HANA storage",
          "Automated multi-region disaster recovery (RPO < 15m, RTO < 2h)",
        ],
        href: "/services/sap/sap-migration-to-cloud",
        icon: Server,
        logoImage: "/icons/sap/SAP_Migration_to_Cloud-removebg-preview.png",
      },
      {
        title: "SAP Custom Development",
        subtitle: "BTP, Clean Core ABAP & Fiori Apps",
        badge: "Clean Core Innovation",
        desc: "Modern extension development on SAP Business Technology Platform (BTP), ABAP RESTful Application Programming (RAP), and custom Fiori apps.",
        features: [
          "Clean-core side-by-side extensions built on SAP BTP",
          "Responsive SAP Fiori & UI5 mobile and web applications",
          "Custom SAC analytics dashboards and Core Data Services (CDS)",
        ],
        href: "/services/sap/sap-custom-development",
        icon: Code2,
        logoImage: "/icons/sap/SAP_Custom_Development-removebg-preview.png",
      },
    ],
  },
  {
    id: "it-custom-solutions",
    anchorId: "it-custom-solutions",
    title: "IT & Custom Solutions",
    badge: "CUSTOM SOFTWARE, CLOUD & CYBERSECURITY",
    overview:
      "Enterprise custom software, autonomous AI agent systems, zero-trust network perimeter defense, and comprehensive hybrid cloud infrastructure services.",
    hubUrl: "/services/it-custom-solutions",
    icon: Code2,
    gradient: "from-emerald-600 via-teal-600 to-cyan-600",
    img: "/services/it-n-cloud-infrastructure.webp",
    tags: ["Full-Stack Engineering", "Agentic AI", "Zero Trust", "VAPT & ISO 27001", "Hybrid Cloud & DR"],
    capabilities: [
      {
        title: "IT Infrastructure Services",
        subtitle: "Cloud, Networks & 24/7 SLA Management",
        badge: "Infrastructure",
        desc: "Robust, high-availability hybrid cloud and network management engineered for 99.99% uptime with proactive telemetry.",
        features: [
          "Cloud infrastructure management across AWS, Azure, and GCP",
          "Enterprise email management (M365, Google Workspace, Zimbra)",
          "Network setup, SD-WAN, managed switches & firewall policies",
        ],
        href: "/services/it-custom-solutions/it-infrastructure-services",
        icon: Server,
      },
      {
        title: "Custom Software Application Development",
        subtitle: "Bespoke Web, Mobile & Microservices",
        badge: "Software Engineering",
        desc: "Tailor-made software platforms engineered with high-throughput microservices to solve your most complex operational challenges.",
        features: [
          "Full-stack web apps (React, Angular, Node.js, Python, Go)",
          "Enterprise mobile applications for field workforce enablement",
          "Legacy software modernization into modular microservices",
        ],
        href: "/services/it-custom-solutions/custom-software-application-development",
        icon: Code2,
      },
      {
        title: "Custom AI Application Development",
        subtitle: "Autonomous Agents & Predictive Intelligence",
        badge: "Applied AI",
        desc: "Intelligent AI-driven applications and agentic workflows to automate decision-making, predictive maintenance, and document processing.",
        features: [
          "Autonomous multi-agent AI swarms for complex decision execution",
          "Predictive analytics engines for maintenance & demand forecasting",
          "Intelligent document processing (IDP) for invoices & contracts",
        ],
        href: "/services/it-custom-solutions/custom-ai-application-development",
        icon: Cpu,
      },
      {
        title: "Network Security Implementation",
        subtitle: "Zero-Trust & Next-Gen Perimeter Defense",
        badge: "Zero-Trust Defense",
        desc: "Robust cybersecurity architectures to protect your enterprise network, hybrid endpoints, and confidential intellectual property.",
        features: [
          "Next-Generation Firewalls (Fortinet, Check Point, Sophos, Cisco)",
          "Zero Trust Network Access (ZTNA) & micro-segmentation",
          "Endpoint Detection & Response (CrowdStrike, Sophos EDR/XDR)",
        ],
        href: "/services/it-custom-solutions/network-security-implementation",
        icon: Lock,
      },
      {
        title: "Security Audits",
        subtitle: "VAPT & ISO 27001 Posture Review",
        badge: "Vulnerability & VAPT",
        desc: "Comprehensive vulnerability assessments and penetration testing to identify architectural risks and maintain regulatory posture.",
        features: [
          "Black-box, grey-box, and white-box penetration testing (VAPT)",
          "ISO 27001 & DPDP compliance readiness gap analysis",
          "Source code security review (SAST/DAST) & phishing simulations",
        ],
        href: "/services/it-custom-solutions/security-audits",
        icon: ShieldCheck,
      },
      {
        title: "IT System Audits",
        subtitle: "ITGC Governance, FinOps & BCP/DR Audits",
        badge: "Compliance & Governance",
        desc: "In-depth evaluations of your IT infrastructure for performance, cost efficiency, disaster recovery readiness, and governance.",
        features: [
          "IT General Controls (ITGC) access, changes & audit trails",
          "Cloud FinOps reviews eliminating idle compute to reduce spend",
          "Disaster recovery (DR/BCP) simulation validating RTO/RPO targets",
        ],
        href: "/services/it-custom-solutions/it-system-audits",
        icon: FileCheck2,
      },
    ],
  },
  {
    id: "zoho",
    anchorId: "zoho",
    title: "Zoho Practice",
    badge: "PREMIUM ZOHO ENTERPRISE SUITE",
    overview:
      "Enterprise Zoho consulting and deployment covering CRM, GST financial accounting, hire-to-retire HRMS, and low-code operational orchestration.",
    hubUrl: "/services/zoho",
    icon: Blocks,
    gradient: "from-red-600 via-rose-600 to-orange-600",
    img: "/services/zoho-experts.webp",
    useZohoLogo: true,
    tags: ["Zoho One", "Zoho CRM Plus", "GST Accounting (Books)", "People & Payroll", "Low-Code Creator"],
    capabilities: [
      {
        title: "Zoho CRM",
        subtitle: "Sales Automation & Pipeline Governance",
        badge: "Lead-to-Cash",
        desc: "End-to-end sales lifecycle automation, Zia AI predictive lead scoring, multi-channel communication, and executive pipeline dashboards.",
        features: [
          "Custom pipeline stages, blueprint rules, and deal progression SLAs",
          "Zia AI predictive win-rate scoring and workflow recommendations",
          "Seamless telephony, WhatsApp, and email communication logging",
        ],
        href: "/services/zoho/zoho-crm",
        icon: Users,
        logoImage: "/icons/zoho/Zoho_CRM_Icon_-_Acceleron_Solution-removebg-preview.png",
      },
      {
        title: "Zoho Books",
        subtitle: "Financial Accounting & GST Compliance",
        badge: "Smart Finance",
        desc: "Automated GST-compliant invoicing, multi-bank reconciliation, expense management, and automated tax filing for enterprises.",
        features: [
          "Direct e-invoicing & e-way bill generation with tax authorities",
          "Automated bank statement feeds and rule-based reconciliation",
          "Multi-currency support and real-time financial reporting (P&L, Balance Sheet)",
        ],
        href: "/services/zoho/zoho-books",
        icon: Award,
        logoImage: "/icons/zoho/Zoho_Books_Icon_-_Acceleron_Solution-removebg-preview.png",
      },
      {
        title: "Zoho HRMS (People and Payroll)",
        subtitle: "Hire-to-Retire Employee Lifecycle",
        badge: "Human Capital",
        desc: "Centralized employee database, biometric attendance integration, leave management, performance appraisals, and statutory payroll processing.",
        features: [
          "Biometric and mobile attendance syncing with shift scheduling",
          "Automated statutory payroll calculations (PF, ESI, TDS, PT)",
          "Employee self-service (ESS) portal for leave, claims, and tax slips",
        ],
        href: "/services/zoho/zoho-hrms-people-and-payroll",
        icon: Briefcase,
        logoImage: "/icons/zoho/Zoho_People_and_Payroll_-_Zoho_HRMS_-_Acceleron_Solutions-removebg-preview.png",
      },
      {
        title: "Zoho ERP",
        subtitle: "Zoho One Unified Enterprise Suite",
        badge: "Unified Ecosystem",
        desc: "Unified operating system integrating inventory, finance, project management, and custom low-code Zoho Creator applications.",
        features: [
          "Multi-warehouse inventory tracking and purchase automation",
          "Milestone-based project management with billable time tracking",
          "Custom low-code operational tools engineered on Zoho Creator",
        ],
        href: "/services/zoho/zoho-erp",
        icon: Layers,
        logoImage: "/icons/zoho/Zoho_ERP_Icon_-_Acceleron_Solution-removebg-preview.png",
      },
      {
        title: "Zoho Mail",
        subtitle: "Secure Business Email & Collaboration",
        badge: "Corporate Email",
        desc: "Encrypted, ad-free enterprise email hosting featuring integrated calendar, task management, notes, and strict DLP compliance.",
        features: [
          "Custom business domain email hosting with 99.9% uptime SLA",
          "Comprehensive administrative controls, e-discovery, and backup policies",
          "Built-in calendar, tasks, notes, and file attachments suite",
        ],
        href: "/services/zoho/zoho-mail",
        icon: Mail,
        logoImage: "/icons/zoho/Zoho_Mail_Icon_-_Acceleron_Solution-removebg-preview.png",
      },
    ],
  },
  {
    id: "manageengine",
    anchorId: "manageengine",
    title: "ManageEngine Practice",
    badge: "UNIFIED IT INFRASTRUCTURE & ENDPOINT GOVERNANCE",
    overview:
      "Enterprise ManageEngine implementation and managed support: unified endpoint management, network telemetry, mobile device security, and ITIL service desks.",
    hubUrl: "/services/manageengine",
    icon: Server,
    gradient: "from-slate-600 via-zinc-700 to-slate-800",
    img: "/services/ManageEngine-Acceleron Solutions.png",
    logoImg: "/ManageEngine/ManageEngine Logo.png",
    tags: ["ITSM ServiceDesk Plus", "OpManager Telemetry", "Endpoint Central", "MDM Fleet Management", "Patch Automation"],
    capabilities: [
      {
        title: "ManageEngine-ITSM",
        subtitle: "ServiceDesk Plus Enterprise ITSM",
        badge: "ITIL Service Desk",
        desc: "ITIL-aligned service catalog, incident governance, problem resolution, change workflows, and CMDB asset relationship mapping.",
        features: [
          "ITIL-aligned incident, problem, and change management workflows",
          "Automated SLA escalation matrices and service request catalog",
          "CMDB configuration tracking with asset lifecycle governance",
        ],
        href: "/services/manageengine/manageengine-itsm",
        icon: Headphones,
        logoImage: "/ManageEngine/ManageEngine Logo.png",
      },
      {
        title: "ManageEngine-Op Manager",
        subtitle: "Network & Server Infrastructure Monitoring",
        badge: "Network Telemetry",
        desc: "Real-time network performance monitoring, switch/router tracking, server availability metrics, and proactive bandwidth analysis.",
        features: [
          "Live monitoring of routers, switches, firewalls, and virtual servers",
          "Threshold-based multi-channel alerting (SMS, Email, Webhooks)",
          "NetFlow bandwidth analysis and traffic bottleneck identification",
        ],
        href: "/services/manageengine/manageengine-op-manager",
        icon: Activity,
        logoImage: "/ManageEngine/ManageEngine Logo.png",
      },
      {
        title: "ManageEngine-Endpoint Control",
        subtitle: "Endpoint Central Unified Management",
        badge: "Endpoint Security",
        desc: "Centralized patch management, automated software deployment, remote troubleshooting, and asset vulnerability remediation across OS fleets.",
        features: [
          "Automated OS and third-party software patch management",
          "Standardized software package deployment across distributed fleets",
          "Remote desktop control with integrated audit logging",
        ],
        href: "/services/manageengine/manageengine-endpoint-control",
        icon: ShieldCheck,
        logoImage: "/ManageEngine/ManageEngine Logo.png",
      },
      {
        title: "ManageEngine-MDM Plus",
        subtitle: "Mobile Device & Fleet Management",
        badge: "Enterprise Mobility",
        desc: "Enterprise mobility management for smartphones, tablets, and ruggedized devices, enforcing containerization and corporate security.",
        features: [
          "Zero-touch enrollment for iOS, Android, macOS, and Windows",
          "Corporate containerization ensuring personal/work data isolation",
          "Single and multi-app kiosk mode for shop-floor field tablets",
        ],
        href: "/services/manageengine/manageengine-mdm-plus",
        icon: Server,
        logoImage: "/ManageEngine/ManageEngine Logo.png",
      },
    ],
  },
];

const LOCATIONS = [
  {
    name: "Acceleron Solutions Pvt. Ltd.",
    badge: "GLOBAL DELIVERY HEADQUARTERS",
    city: "Kolkata Global HQ",
    address: "3rd Floor, STPI IT Park, Sector V, Salt Lake, Kolkata 700091",
    role: "Global Delivery Headquarters & Centers of Excellence",
    features: [
      "24/7 Global Network Operations Center (NOC) & SOC",
      "SAP Competency & Enterprise Innovation Lab",
      "Zoho Suite Unified Demonstration Center",
    ],
    icon: Building2,
  },
  {
    name: "Acceleron Solutions Pvt. Ltd.",
    badge: "STRATEGIC ADVISORY & CONSULTING",
    city: "Delhi NCR Executive Hub",
    address: "801-802 Kailash Building, 26 KG Marg, Janpath, Central Delhi 110001",
    role: "Strategic Client Advisory & Executive Office",
    features: [
      "Enterprise Solution Architect Advisory",
      "PSU & Government Transformation Office",
      "Executive Briefing & Strategy Suite",
    ],
    icon: Compass,
  },
  {
    name: "Acceleron Global Network",
    badge: "NORTH AMERICA ENGAGEMENTS",
    city: "USA Engagement Hub",
    address: "West Virginia & North American Enterprise Delivery Network",
    role: "North America Client Engagements & Mining Operations",
    features: [
      "Heavy Equipment & Mining ERP Modernization",
      "Cloud Infrastructure Architecture & 24/7 Support",
      "Real-Time Telemetry & Field Mobility Systems",
    ],
    icon: Globe,
  },
  {
    name: "Acceleron Global Network",
    badge: "INTERNATIONAL FOOTPRINT",
    city: "APAC & Global Delivery Hub",
    address: "Active Engagements across Singapore, Australia (NSW) & Middle East",
    role: "International Client Delivery & Follow-the-Sun SLA Services",
    features: [
      "Follow-the-Sun SLA Governance & Support",
      "Multi-Regional Cloud Compliance & Security",
      "Cross-Border Digital Engineering & Integration",
    ],
    icon: Server,
  },
];

const FAQS = [
  {
    q: "How does Acceleron manage multi-practice enterprise engagements?",
    a: "Acceleron delivers unified governance through a designated Client Partner and Solution Lead. Whether your engagement combines SAP core ERP with Zoho CRM, custom AI microservices, and ManageEngine infrastructure monitoring, all delivery streams adhere to standardized SLA frameworks, shared architectural blueprints, and unified project management.",
  },
  {
    q: "What SLA commitments are backed by Acceleron's Managed Services?",
    a: "Our Managed Services (AMS and IT Infrastructure) feature tiered SLAs with guaranteed response times under 15 minutes for critical P1 incidents. We commit to 99.98%+ system availability, proactive system hygiene checks, and root-cause remediation rather than temporary ticket closures.",
  },
  {
    q: "Can Acceleron help transition existing legacy systems to SAP or Cloud?",
    a: "Yes. Our team specializes in complex data transitions, cloud migrations, and ERP modernizations. Utilizing Near-Zero Downtime (NZDT) data replication, pre-built migration accelerators, and phased cutover roadmaps, we migrate mission-critical systems with minimal impact on daily manufacturing and business operations.",
  },
  {
    q: "How does Acceleron handle information security and data compliance?",
    a: "We adhere to ISO 27001, SOC 2, and DPDP compliance standards. Our engineers implement zero-trust perimeter defense, role-based access control (RBAC), end-to-end data encryption in transit and at rest, and regular automated VAPT audits across all customer environments.",
  },
  {
    q: "What engagement models are available for enterprise clients?",
    a: "We offer flexible, client-aligned engagement models including dedicated Center of Excellence (CoE) retainers, outcome-based fixed-fee deliverables, specialized talent augmentation, and 24/7 follow-the-sun AMS support with transparent monthly SLA performance dashboards.",
  },
  {
    q: "How can we engage Acceleron for a preliminary assessment or POC?",
    a: "Engaging us begins with an initial technical discovery session with our practice leaders. We assess your existing landscape, define concrete ROI objectives, and can deliver a time-boxed Proof of Concept (POC) or readiness audit (such as S/4HANA Readiness or VAPT Security Audit) before full-scale deployment.",
  },
];

function CapabilityCardItem({
  cap,
  practiceTitle,
}: {
  cap: CapabilityCard;
  practiceTitle: string;
}) {
  return (
    <article className="group relative rounded-xl border border-border/80 bg-card p-5 sm:p-6 h-full shadow-xs hover:border-black transition-colors flex flex-col justify-between">
      <div>
        {/* Card Header: Icon & Badge */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="h-11 w-11 rounded-lg bg-muted border border-border/60 p-2 flex items-center justify-center shrink-0">
            {cap.logoImage ? (
              <img
                src={getAssetUrl(cap.logoImage)}
                alt={`${cap.title} logo`}
                loading="lazy"
                className="max-h-full max-w-full object-contain filter"
              />
            ) : (
              <cap.icon className="h-5 w-5 text-brand-red" />
            )}
          </div>
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-md border border-border/60 text-right">
            {cap.badge}
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-base sm:text-lg font-bold text-foreground mb-1 group-hover:text-brand-red transition-colors leading-snug">
          {cap.title}
        </h3>
        <div className="text-xs font-semibold text-brand-red mb-3">
          {cap.subtitle}
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mb-4">
          {cap.desc}
        </p>

        {/* Deliverables Block */}
        <div className="space-y-2 pt-3 border-t border-border/50 mb-5 bg-white p-3 rounded-md border border-neutral-200">
          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 flex items-center justify-between">
            <span>Key Deliverables</span>
            <span className="text-[10px] font-mono text-brand-red font-semibold">
              3 Scopes
            </span>
          </div>
          {cap.features.map((feat: string, fIdx: number) => (
            <div
              key={fIdx}
              className="flex items-start gap-2 text-xs text-black leading-snug"
            >
              <Check className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Card Action Button */}
      <div className="pt-3.5 border-t border-border/50 flex items-center justify-between gap-3">
        <Link
          to={cap.href as any}
          className="btn btn-primary btn-sm w-full sm:w-auto"
        >
          <span>Explore Capability</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <span className="text-[11px] font-medium text-black hidden sm:inline">
          {practiceTitle}
        </span>
      </div>
    </article>
  );
}

function ServicesHub() {
  const [selectedPractice, setSelectedPractice] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Filtered practices and capabilities based on user selection & search query
  const filteredPractices = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return PRACTICES.map((practice) => {
      // Check practice filter
      const matchesPracticeTab =
        selectedPractice === "all" || practice.id === selectedPractice;

      if (!matchesPracticeTab) {
        return null;
      }

      // Check capabilities inside practice
      if (!q) {
        return practice;
      }

      const matchingCaps = practice.capabilities.filter(
        (cap) =>
          cap.title.toLowerCase().includes(q) ||
          cap.subtitle.toLowerCase().includes(q) ||
          cap.badge.toLowerCase().includes(q) ||
          cap.desc.toLowerCase().includes(q) ||
          cap.features.some((f) => f.toLowerCase().includes(q))
      );

      // If practice title matches query, keep all capabilities, else keep matching ones
      const practiceMatches =
        practice.title.toLowerCase().includes(q) ||
        practice.overview.toLowerCase().includes(q) ||
        practice.tags.some((t) => t.toLowerCase().includes(q));

      if (practiceMatches) {
        return practice;
      }

      if (matchingCaps.length > 0) {
        return {
          ...practice,
          capabilities: matchingCaps,
        };
      }

      return null;
    }).filter(Boolean) as PracticeSection[];
  }, [selectedPractice, searchQuery]);

  // Total matching capability count
  const totalMatchingCapabilities = useMemo(() => {
    return filteredPractices.reduce(
      (acc, p) => acc + p.capabilities.length,
      0
    );
  }, [filteredPractices]);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* ═══════════════════ SECTION 1: FIXED CURTAIN HERO BANNER ═══════════════════ */}
      <PageHero
        badge="ENTERPRISE PRACTICES & CONSULTING"
        title="Enterprise Practices & Consulting Services"
        subtitle="Comprehensive technology consulting covering SAP enterprise transformation, custom software & AI engineering, modern Zoho deployments, and ManageEngine unified IT infrastructure governance."
        breadcrumbs={[{ label: "Services" }]}
        image="/capital_goods.jpg"
        ctaText="Explore Practice Portfolio"
        ctaHref="#practice-navigation"
        secondaryCtaText="Consult Practice Leads"
        secondaryCtaHref="/contact#form"
      />

      {/* ═══════════════════ CONTINUOUS CURTAIN SHEET ═══════════════════ */}
      {/* Solid background wrapper that smoothly slides over the sticky hero on scroll */}
      <div className="relative z-10 bg-background w-full">
        {/* ═══════════════════ SECTION 1.5: KEY METRICS STRIP ═══════════════════ */}
        <section className="relative bg-background py-10 sm:py-14 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-border/60 gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Key Metrics Driving Transformation Impact
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                Battle-tested consulting practices combining Gainwell's industrial heritage with modern digital execution.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {SERVICES_METRICS.map((metric, idx) => (
                <Reveal key={metric.label} delay={idx * 0.05} className="h-full">
                  <div className="rounded-xl border border-border/80 bg-card p-5 shadow-xs hover:border-black transition-colors h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-border/60">
                        <span className="text-xl sm:text-2xl font-bold font-mono text-foreground tracking-tight">
                          {metric.value}
                        </span>
                        <div className="flex items-center justify-center text-brand-red shrink-0">
                          <metric.icon className="h-4 w-4" />
                        </div>
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-foreground mb-1">
                        {metric.label}
                      </div>
                      <p className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed">
                        {metric.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ STICKY DISCOVERY & FILTER BAR ═══════════════════ */}
        <div
          id="practice-navigation"
          className="sticky top-14 lg:top-16 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur-md py-3 shadow-xs"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl space-y-3">
            {/* Top Row: Search Input + Direct Anchor Links */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              {/* Search Input */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search capabilities (e.g. S/4HANA, VAPT, CRM, ITSM)..."
                  className="w-full pl-9 pr-9 py-2 text-xs sm:text-sm rounded-md border border-neutral-300 bg-white text-black placeholder:text-neutral-500 focus:outline-none focus:border-black transition-all"
                  aria-label="Search enterprise service capabilities"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5 rounded cursor-pointer"
                    aria-label="Clear search query"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Quick Jumps */}
              <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scroll-smooth shrink-0 py-0.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground hidden xl:inline shrink-0 mr-1">
                  Jump to:
                </span>
                {PRACTICES.map((p) => (
                  <a
                    key={p.id}
                    href={`#${p.anchorId}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-card hover:bg-muted hover:border-brand-red/40 hover:text-brand-red px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-foreground transition-all shrink-0"
                  >
                    <p.icon className="h-3.5 w-3.5 text-brand-red shrink-0" />
                    <span>{p.title.replace(" Practice", "")}</span>
                  </a>
                ))}
                <a
                  href="#delivery-locations"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-card hover:bg-muted hover:border-brand-red/40 hover:text-brand-red px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-foreground transition-all shrink-0"
                >
                  <MapPin className="h-3.5 w-3.5 text-brand-red shrink-0" />
                  <span>Locations</span>
                </a>
                <a
                  href="#faqs"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-card hover:bg-muted hover:border-brand-red/40 hover:text-brand-red px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-foreground transition-all shrink-0"
                >
                  <span>FAQs</span>
                </a>
              </div>
            </div>

            {/* Bottom Row: Filter Tabs & Results Status */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-border/40">
              {/* Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 w-full sm:w-auto">
                <span className="text-[11px] font-semibold text-muted-foreground mr-1 hidden sm:inline">
                  Filter:
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPractice("all")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                    selectedPractice === "all"
                      ? "bg-brand-red text-white shadow-xs"
                      : "bg-muted text-muted-foreground hover:text-foreground border border-border/60"
                  }`}
                >
                  All Practices ({PRACTICES.reduce((acc, p) => acc + p.capabilities.length, 0)})
                </button>
                {PRACTICES.map((p) => {
                  const isSelected = selectedPractice === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPractice(p.id)}
                      className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                        isSelected
                          ? "bg-brand-red text-white shadow-xs"
                          : "bg-muted text-muted-foreground hover:text-foreground border border-border/60"
                      }`}
                    >
                      {p.title.replace(" Practice", "")} ({p.capabilities.length})
                    </button>
                  );
                })}
              </div>

              {/* Live Filter Indicator */}
              {(selectedPractice !== "all" || searchQuery) && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>
                    Showing <strong className="text-foreground">{totalMatchingCapabilities}</strong> of{" "}
                    {PRACTICES.reduce((acc, p) => acc + p.capabilities.length, 0)} capabilities
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPractice("all");
                      setSearchQuery("");
                    }}
                    className="text-xs font-bold text-brand-red hover:underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ═══════════════════ SECTION 2: EXECUTIVE PRACTICE DIRECTORY ═══════════════════ */}
        <section
          id="practices"
          className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 py-12 sm:py-16 md:py-20 border-b border-border/80 scroll-mt-28"
        >
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4 leading-tight">
                One Technology Partner. Every Layer of Your Stack.
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
                From enterprise SAP ERP consulting to custom AI development, modern Zoho deployment, and ManageEngine infrastructure monitoring, our practices provide integrated end-to-end execution.
              </p>
            </div>
          </Reveal>

          {/* 4 PRACTICE SUMMARY CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {PRACTICES.map((practice, idx) => (
              <div key={practice.id} className="h-full">
                <Reveal delay={idx * 0.08} className="h-full">
                  <div className="rounded-xl border border-border/80 bg-card p-5 sm:p-6 h-full shadow-xs hover:border-black transition-colors flex flex-col justify-between">
                    <div>
                      {/* Top Row */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-muted text-brand-red border border-border/70">
                          {practice.capabilities.length} Capabilities
                        </span>
                        <div className="h-9 w-9 rounded-lg bg-muted border border-border/60 flex items-center justify-center text-foreground p-1.5">
                          {practice.useZohoLogo ? (
                            <ZohoLogo className="h-5 w-5" />
                          ) : practice.logoImg ? (
                            <img
                              src={getAssetUrl(practice.logoImg)}
                              alt={practice.title}
                              className="max-h-full max-w-full object-contain"
                            />
                          ) : (
                            <practice.icon className="h-5 w-5 text-brand-red" />
                          )}
                        </div>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                        {practice.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                        {practice.overview}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        {practice.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-medium bg-muted/70 text-black px-2 py-0.5 rounded border border-border/50"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Capability List */}
                      <div className="space-y-1 pt-3 border-t border-border/60">
                        {practice.capabilities.map((c) => (
                          <Link
                            key={c.title}
                            to={c.href as any}
                            className="group flex items-center justify-between rounded-md px-2 py-1.5 text-xs font-medium text-black hover:text-brand-red hover:bg-muted transition-colors"
                          >
                            <span className="flex items-center gap-2 truncate">
                              <span className="h-1.5 w-1.5 rounded-full bg-brand-red/60 group-hover:bg-brand-red transition-colors shrink-0" />
                              <span className="truncate">{c.title}</span>
                            </span>
                            <ChevronRight className="h-3.5 w-3.5 text-black group-hover:text-brand-red group-hover:translate-x-0.5 transition-all shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-border/60 flex items-center gap-2">
                      <a
                        href={`#${practice.anchorId}`}
                        className="btn btn-primary btn-sm flex-1 justify-center"
                      >
                        <span>Explore Practice</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                      <Link
                        to={practice.hubUrl as any}
                        className="btn btn-secondary btn-sm px-2.5"
                        title={`Open dedicated ${practice.title} page`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════ SECTION 3: DEEP-DIVE PRACTICE SECTIONS ═══════════════════ */}
        {filteredPractices.length === 0 ? (
          <section className="container mx-auto px-4 sm:px-6 max-w-3xl py-16 text-center">
            <div className="rounded-xl border border-dashed border-border/80 bg-card p-10 shadow-xs">
              <SlidersHorizontal className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                No matching capabilities found
              </h3>
              <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
                We couldn't find any service capabilities matching "{searchQuery}". Try searching for terms like "S/4HANA", "CRM", "Security", or "Cloud".
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPractice("all");
                    setSearchQuery("");
                  }}
                  className="btn btn-secondary btn-sm"
                >
                  Clear Search &amp; Filters
                </button>
                <Link to="/contact" className="btn btn-primary btn-sm">
                  Request Custom Solution
                </Link>
              </div>
            </div>
          </section>
        ) : (
          filteredPractices.map((practice, pIdx) => (
            <section
              key={practice.id}
              id={practice.anchorId}
              className={`container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 py-16 sm:py-20 scroll-mt-28 ${
                pIdx < filteredPractices.length - 1 ? "border-b border-border/80" : ""
              }`}
            >
              <Reveal>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
                  <div className="max-w-3xl space-y-3">
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
                      {practice.title}
                    </h2>
                    <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed">
                      {practice.overview}
                    </p>
                    {/* Practice Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {practice.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium bg-muted text-black px-2.5 py-0.5 rounded-md border border-border/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                    <Link
                      to={practice.hubUrl as any}
                      className="btn btn-secondary btn-sm flex-1 sm:flex-initial"
                    >
                      <span>Dedicated Hub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/contact"
                      hash="form"
                      className="btn btn-primary btn-sm flex-1 sm:flex-initial"
                    >
                      Consult Specialists
                    </Link>
                  </div>
                </div>
              </Reveal>

              {/* CAPABILITY CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-7">
                {practice.capabilities.map((cap, cIdx) => (
                  <Reveal key={cap.title} delay={cIdx * 0.06} className="h-full">
                    <CapabilityCardItem
                      cap={cap}
                      practiceTitle={practice.title.replace(" Practice", "")}
                    />
                  </Reveal>
                ))}
              </div>
            </section>
          ))
        )}

        {/* ═══════════════════ SECTION 4: GLOBAL DELIVERY & CONTACT ═══════════════════ */}
        <section
          id="delivery-locations"
          className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 py-16 sm:py-24 border-t border-border/80 scroll-mt-28"
        >
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                Global Delivery Hubs &amp; Strategic Network
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                Serving enterprise clients worldwide with 24/7 follow-the-sun governance from our Global Delivery Headquarters, executive advisory centers, and cross-border international delivery network.
              </p>
            </div>
          </Reveal>

          {/* 4 GLOBAL DELIVERY HUBS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-8">
            {LOCATIONS.map((loc, idx) => (
              <div key={loc.city} className="h-full">
                <Reveal delay={idx * 0.08} className="h-full">
                  <div className="rounded-xl border border-border/80 bg-card p-6 h-full shadow-xs hover:border-black transition-colors flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center justify-center text-brand-red">
                          <loc.icon className="h-5 w-5" />
                        </div>
                        <span className="text-[10px] font-semibold tracking-wider uppercase bg-muted text-brand-red px-2 py-0.5 rounded-md border border-border/60">
                          {loc.badge}
                        </span>
                      </div>

                      <div className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1">
                        {loc.name}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2.5">
                        {loc.city}
                      </h3>

                      <div className="flex items-start gap-2.5 text-xs text-black bg-muted/40 p-3 rounded-lg border border-border/50 mb-5">
                        <MapPin className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{loc.address}</span>
                      </div>

                      <div className="space-y-2 pt-1">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Key Capabilities
                        </div>
                        {loc.features.map((feat, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-start gap-2 text-xs text-black leading-snug"
                          >
                            <Check className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-border/60">
                      <Link
                        to="/contact"
                        hash="form"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:underline transition-colors"
                      >
                        <span>Connect With Hub</span>
                        <ArrowRight className="h-3.5 w-3.5 text-brand-red" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>

          {/* DIRECT COMMUNICATIONS BANNER */}
          <Reveal delay={0.2}>
            <div className="rounded-xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center text-brand-red shrink-0">
                  <Headphones className="h-6 w-6" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-wider uppercase bg-muted text-brand-red px-2 py-0.5 rounded-md border border-border/60 mb-1">
                    24/7 Global Enterprise Support Desk
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    Reach Our Global Delivery Specialists
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                    Direct escalation lines backed by defined enterprise SLAs and 24/7 NOC/SOC coverage.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
                <a
                  href="mailto:enquiry@acceleronsolutions.io"
                  className="btn btn-secondary btn-sm"
                >
                  <Mail className="h-4 w-4 text-brand-red" />
                  <span>enquiry@acceleronsolutions.io</span>
                </a>
                <a
                  href="tel:+913335346222"
                  className="btn btn-secondary btn-sm"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  <span>033 3534 6222</span>
                </a>
                <Link
                  to="/contact"
                  hash="form"
                  className="btn btn-primary btn-sm justify-center"
                >
                  <span>Consult Global Specialists</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ═══════════════════ SECTION 5: ENTERPRISE DIFFERENTIATORS ═══════════════════ */}
        <section className="bg-white text-black border-y border-neutral-200 py-14 sm:py-18 md:py-22 relative z-10">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                  Why Enterprises Partner With Acceleron
                </h2>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  Combining industrial engineering heritage with agile digital expertise to deliver measurable P&amp;L impact.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                {
                  title: "80+ Years Industrial Pedigree",
                  desc: "Rooted in Gainwell Group's heavy industry legacy, understanding plant operations from the ground up.",
                  icon: Building2,
                },
                {
                  title: "Guaranteed SLA Governance",
                  desc: "Strict enterprise response commitments with real-time ITSM monitoring and dedicated account partners.",
                  icon: Clock,
                },
                {
                  title: "Certified Multi-Cloud Teams",
                  desc: "Certified professionals across SAP S/4HANA, BTP, AWS, Azure, Zoho, and ManageEngine.",
                  icon: Award,
                },
                {
                  title: "Accelerated Value Realization",
                  desc: "Pre-built integration accelerators, industry templates, and modular delivery models for rapid time-to-value.",
                  icon: Zap,
                },
              ].map((d, dIdx) => (
                <div key={d.title} className="h-full">
                  <Reveal delay={dIdx * 0.08} className="h-full">
                    <div className="rounded-xl border border-border/70 bg-card p-5 sm:p-6 shadow-xs hover:border-black transition-colors h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-start text-brand-red mb-4">
                          <d.icon className="h-5 w-5" />
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-foreground mb-1.5">
                          {d.title}
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {d.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 6: FAQS ═══════════════════ */}
        <section
          id="faqs"
          className="container mx-auto px-4 sm:px-6 max-w-4xl relative z-10 py-14 sm:py-20 md:py-24 scroll-mt-28"
        >
          <Reveal>
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                Enterprise Practice Inquiries
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="w-full space-y-3 sm:space-y-4">
              {FAQS.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="rounded-xl border border-border/80 bg-card px-5 sm:px-6 py-1 shadow-xs data-[state=open]:border-brand-red/50 transition-colors"
                >
                  <AccordionTrigger className="text-left font-semibold text-foreground hover:text-brand-red hover:no-underline py-3.5 sm:py-4 text-sm sm:text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-xs sm:text-sm leading-relaxed pb-4 pt-1">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </section>

        {/* ═══════════════════ SECTION 7: BOTTOM CTA BANNER ═══════════════════ */}
        <section className="border-t border-border/80 bg-gradient-to-br from-card via-card to-brand-red/5 py-14 sm:py-18 md:py-22">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl text-center">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                Ready to Accelerate Your Enterprise Transformation?
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed">
                Discuss your architectural roadmap, S/4HANA migrations, custom software engineering, Zoho automation, or infrastructure governance with our practice directors today.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
                <Link
                  to="/contact"
                  hash="form"
                  className="btn btn-primary btn-lg shadow-md shadow-brand-red/20"
                >
                  Schedule Solution Consultation
                </Link>
                <a
                  href="tel:+913335346222"
                  className="btn btn-secondary btn-lg inline-flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  <span>Call 033 3534 6222</span>
                </a>
                <a
                  href="mailto:enquiry@acceleronsolutions.io"
                  className="btn btn-secondary btn-lg inline-flex items-center justify-center gap-2"
                >
                  <Mail className="h-4 w-4 text-brand-red" />
                  <span>Email RFP</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </main>
  );
}

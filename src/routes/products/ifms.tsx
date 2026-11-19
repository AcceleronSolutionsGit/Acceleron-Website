import { createFileRoute } from "@tanstack/react-router";
import {
  MapPin,
  Smartphone,
  History,
  Timer,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/ifms")({
  head: () => ({
    meta: [
      {
        title: "iFMS - Intelligent Field Management System | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "iFMS is an advanced field service management platform optimizing mobile workforce dispatch, machinery servicing, spare parts requisition, and SLA compliance.",
      },
    ],
  }),
  component: IFMSProductPage,
});

const IFMS_DATA: ProductDetailData = {
  badge: "CX SOLUTIONS • FIELD SERVICE MANAGEMENT",
  title: "iFMS – Intelligent Field Management System",
  subtitle:
    "iFMS (Intelligent Field Management System) is an advanced field service management platform designed to optimize mobile workforce operations, equipment servicing and customer support delivery. It connects dispatch centres with field technicians in real time, enabling faster response, efficient spare parts utilization and consistent service quality.",
  categoryTitle: "CX Solutions",
  categoryHref: "/products/cx-solutions",
  productName: "iFMS",
  heroImage: "/products/featured-applications/Intelligent Feild Service Management.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Empowering Frontline Engineers with Real-Time Field Telemetry",
  overviewDesc:
    "iFMS integrates with Enterprise Resource Planning (ERP), inventory management, and customer warranty databases to provide end-to-end service visibility and support coordinated field operations. By giving technicians complete asset histories and direct parts requisition tools, field teams resolve machinery breakdowns on the first visit.",
  highlights: [
    {
      title: "ERP & Inventory Synced",
      desc: "Automated parts requisition & billing",
      icon: CheckCircle2,
    },
    {
      title: "Intelligent Dispatch",
      desc: "Skill, proximity & SLA-based allocation",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "iFMS At A Glance",
    title: "Transforming Field Service Execution",
    bullets: [
      "Reduces call assignment delay from 60 mins to under 2 mins.",
      "Instant access to complete machinery service histories and manuals.",
      "Captures digital customer signatures and photo evidence on-site.",
      "Live GPS routing and proactive SLA breach warnings for supervisors.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Field Modules",
  capabilitiesDesc:
    "Engineered for heavy industrial equipment, machinery dealerships, fleet operators, and field service contractors.",
  capabilities: [
    {
      title: "Smart Dispatch & Scheduling",
      desc: "Automated allocation of service requests based on technician skill sets, certifications, tools, and geographic proximity.",
      icon: MapPin,
      metric: "Intelligent Triage",
    },
    {
      title: "Mobile Field Execution",
      desc: "An intuitive mobile application enabling technicians to access service histories, log work performed, capture digital signatures and request spare parts on-site.",
      icon: Smartphone,
      metric: "Offline-Ready App",
    },
    {
      title: "Asset & Service History Tracking",
      desc: "A centralized repository of machinery service records, maintenance schedules, telemetry logs, and warranty statuses.",
      icon: History,
      metric: "360° Equipment View",
    },
    {
      title: "SLA & Performance Monitoring",
      desc: "Real-time tracking of response and resolution timelines against agreed Service Level Agreements (SLAs).",
      icon: Timer,
      metric: "Guaranteed SLA",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Field Service Resolution Flow",
  workflowDesc:
    "From initial customer service request to intelligent technician dispatch, on-site diagnostics, digital sign-off, and ERP closure.",
  workflowSteps: [
    {
      step: "01",
      title: "Service Ticket Ingestion",
      desc: "Customer inquiries, web portal tickets, or IoT machinery alerts generate prioritized work orders.",
    },
    {
      step: "02",
      title: "Smart Dispatch",
      desc: "Dispatch engine allocates the nearest certified technician with matching equipment expertise.",
    },
    {
      step: "03",
      title: "Diagnostic & Parts Requisition",
      desc: "Technician inspects asset history on mobile app and requisitions required spare parts in real-time.",
    },
    {
      step: "04",
      title: "Execution & Digital Sign-Off",
      desc: "Repairs performed, checklists validated, and customer digital signature captured on-site.",
    },
    {
      step: "05",
      title: "ERP & SLA Closure",
      desc: "Job cards close, inventory decrements in ERP, and warranty claims or commercial billing fire automatically.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Measurable service turnaround improvements, cost reductions, and customer retention gains delivered across equipment operations.",
  benefits: [
    {
      title: "Reduced MTTR & First-Time Fix",
      metric: "Faster MTTR",
      desc: "Reduced mean time to repair (MTTR) and improved first-time fix performance through instant parts availability.",
    },
    {
      title: "Enhanced Customer Satisfaction",
      metric: "+40% CSAT",
      desc: "Enhanced customer satisfaction through transparent communication, live technician tracking, and faster service delivery.",
    },
    {
      title: "Paperless Field Operations",
      metric: "100% Digital",
      desc: "Streamlined field operations with eliminated paperwork, instant digital sign-offs, and automated job card audits.",
    },
    {
      title: "Unified Warranty & Inventory Sync",
      metric: "Zero Leakage",
      desc: "Direct integration connecting spare parts warehouses, warranty claim validation, and billing engines.",
    },
  ],

  relatedProducts: [
    {
      name: "Samriddhi Customer Portal",
      badge: "Customer CX & Loyalty",
      desc: "Unified customer portal for tracking machinery service, fleet health, and reward points.",
      href: "/products/samriddhi",
    },
    {
      name: "Vanijya Billing & Invoicing",
      badge: "Commercial O2C",
      desc: "Commercial transaction and automated billing platform integrated with core ERP.",
      href: "/products/vanijya",
    },
    {
      name: "Warranty Management System",
      badge: "Claims & Governance",
      desc: "Automated warranty validation, claim processing, and OEM reimbursement tracking.",
      href: "/products/warranty-management",
    },
  ],
};

function IFMSProductPage() {
  return <ProductDetailTemplate data={IFMS_DATA} />;
}

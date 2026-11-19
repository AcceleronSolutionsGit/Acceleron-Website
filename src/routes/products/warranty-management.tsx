import { createFileRoute } from "@tanstack/react-router";
import {
  FileBadge,
  FileText,
  SlidersHorizontal,
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/warranty-management")({
  head: () => ({
    meta: [
      {
        title:
          "Customer Warranty Management - Claims & Protection | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Customer Warranty Management platform designed to streamline digital warranty registration, claim processing, validation workflows, and OEM cost recovery.",
      },
    ],
  }),
  component: WarrantyManagementProductPage,
});

const WARRANTY_MANAGEMENT_DATA: ProductDetailData = {
  badge: "CX SOLUTIONS • WARRANTY MANAGEMENT",
  title: "Customer Warranty Management",
  subtitle:
    "Customer Warranty Management is an enterprise digital platform designed to streamline warranty registration, claim processing and validation workflows. By bringing greater transparency and efficiency to both customer-facing and service operations, the platform helps minimize dispute resolution time and supports compliance with OEM and internal warranty guidelines.",
  categoryTitle: "CX Solutions",
  categoryHref: "/products/cx-solutions",
  productName: "Warranty Management",
  heroImage: "/products/featured-applications/Customer Warranty Management Software - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Streamlining Claims & OEM Protection",
  overviewDesc:
    "Our Customer Warranty Management platform integrates with iFMS and inventory management systems to automatically verify parts replacement history and service validity during claim processing. It protects dealerships and industrial distributors from unrecoverable warranty leakage while ensuring clients enjoy prompt warranty fulfillment.",
  highlights: [
    {
      title: "iFMS & Inventory Synced",
      desc: "Automated verification of service logs",
      icon: CheckCircle2,
    },
    {
      title: "OEM Cost Recovery",
      desc: "Complete audit trail for manufacturer settlements",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "Warranty At A Glance",
    title: "Protecting Margins & Trust",
    bullets: [
      "Eliminates fraudulent and expired warranty claims automatically.",
      "Verifies serial numbers and scheduled maintenance history in real-time.",
      "Speeds up claim approvals from weeks to minutes with digital evidence.",
      "Streamlines OEM reimbursement dossiers and scrap part tracking.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Claims Architecture",
  capabilitiesDesc:
    "Rigorous governance modules designed to prevent claim fraud, accelerate customer payouts, and maximize OEM recovery reimbursement.",
  capabilities: [
    {
      title: "Digital Warranty Registration",
      desc: "Seamless registration of equipment warranties, sub-assembly serial numbers, commissioning dates, and coverage periods at point of sale.",
      icon: FileBadge,
      metric: "Instant Commissioning",
    },
    {
      title: "Automated Claim Submission & Triage",
      desc: "Digital logging of warranty claims supported by IoT diagnostic logs, machine photos, failure codes, and technician notes.",
      icon: FileText,
      metric: "Fast-Track Logging",
    },
    {
      title: "Validation & Approval Workflows",
      desc: "Multi-tier approval routing to ensure adherence to warranty terms, excluded wear-and-tear items, and parts return policies.",
      icon: SlidersHorizontal,
      metric: "Fraud-Resistant",
    },
    {
      title: "OEM Recovery & Settlement",
      desc: "Tracking warranty claims against Original Equipment Manufacturers (OEMs) to facilitate structured, efficient cost recovery.",
      icon: RefreshCw,
      metric: "100% OEM Recovery",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Warranty & Reimbursement Lifecycle",
  workflowDesc:
    "From digital commissioning registration to failure logging, eligibility audit, parts dispatch, and OEM settlement.",
  workflowSteps: [
    {
      step: "01",
      title: "Digital Warranty Enrollment",
      desc: "Equipment serial numbers, sub-assemblies, and warranty certificates logged upon commissioning.",
    },
    {
      step: "02",
      title: "Claim Submission & Telematics",
      desc: "Field technician or customer logs failure with machine photos, sensor telemetry, and diagnostic logs.",
    },
    {
      step: "03",
      title: "Eligibility Verification",
      desc: "System verifies maintenance adherence, active policy windows, and contractual coverage clauses.",
    },
    {
      step: "04",
      title: "Part Requisition & Repair",
      desc: "Approved claim automatically dispatches replacement parts via inventory sync without billing friction.",
    },
    {
      step: "05",
      title: "OEM Settlement & Closure",
      desc: "Scrap/return part logistics completed, and recovery claim dossier submitted to OEM for financial reimbursement.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Reduced administrative leakage, accelerated customer resolutions, and fortified brand equity.",
  benefits: [
    {
      title: "Reduced Claim Turnaround Time",
      metric: "-60% Turnaround",
      desc: "Reduced warranty claim processing time and administrative costs through automated eligibility checks.",
    },
    {
      title: "Transparent Dispute Resolution",
      metric: "Zero Ambiguity",
      desc: "More transparent dispute resolution, helping strengthen customer trust, brand credibility, and satisfaction.",
    },
    {
      title: "Improved OEM Cost Recovery",
      metric: "100% Traceable",
      desc: "Improved OEM cost recovery through structured failure data tracking, failed part tags, and digital audit trails.",
    },
    {
      title: "iFMS & Inventory Integration",
      metric: "Unified Sync",
      desc: "Direct synchronization with iFMS for instant validation of maintenance logs, component serial numbers, and replacements.",
    },
  ],

  relatedProducts: [
    {
      name: "iFMS Field Management",
      badge: "Service Dispatch",
      desc: "Intelligent field service dispatch, mobile job cards, and equipment telemetry.",
      href: "/products/ifms",
    },
    {
      name: "Vanijya Billing & Invoicing",
      badge: "Commercial O2C",
      desc: "Commercial transaction and automated billing platform integrated with core ERP.",
      href: "/products/vanijya",
    },
    {
      name: "Samriddhi Customer Loyalty",
      badge: "Customer CX & Loyalty",
      desc: "Reward points accrual and redemption integrated directly with checkout billing.",
      href: "/products/samriddhi",
    },
  ],
};

function WarrantyManagementProductPage() {
  return <ProductDetailTemplate data={WARRANTY_MANAGEMENT_DATA} />;
}

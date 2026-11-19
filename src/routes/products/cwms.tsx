import { createFileRoute } from "@tanstack/react-router";
import {
  FileBadge,
  ShieldCheck,
  Fingerprint,
  BarChart4,
  CheckCircle2,
  Boxes,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/cwms")({
  head: () => ({
    meta: [
      {
        title:
          "Contractor Workforce Management System (CWMS) | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Contractor Workforce Management System (CWMS) for digital onboarding, statutory compliance, biometric gate access, safety inductions, and contractor billing.",
      },
    ],
  }),
  component: CWMSProductPage,
});

const CWMS_DATA: ProductDetailData = {
  badge: "INDUSTRIAL SOLUTIONS • CONTRACTOR WORKFORCE",
  title: "Contractor Workforce Management System (CWMS)",
  subtitle:
    "Acceleron develops and implements Contractor Workforce Management Systems (CWMS) designed to streamline contractor administration, strengthen compliance, and improve workforce productivity across large industrial sites. Our solutions provide a centralized digital platform to manage the entire contractor lifecycle, from onboarding and credential verification to daily attendance, safety compliance, and payroll validation.",
  categoryTitle: "Industrial Solutions",
  categoryHref: "/products/industrial-solutions",
  productName: "CWMS",
  heroImage: "/products/featured-applications/Contractor Workforce Management System - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Statutory Compliance & Gate Control for Industrial Plants",
  overviewDesc:
    "Acceleron's CWMS solutions support statutory labour law compliance, internal corporate governance standards, and plant safety requirements through centralized documentation, verification, and monitoring. Automated gate barriers ensure no worker enters without active insurance, validated medical certificates, and current safety training.",
  highlights: [
    {
      title: "Statutory Labor Law",
      desc: "Automated PF, ESI, and wage audit",
      icon: CheckCircle2,
    },
    {
      title: "Biometric Gate Interlock",
      desc: "Blocks uncertified entry automatically",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "CWMS At A Glance",
    title: "Transforming Contract Labor Governance",
    bullets: [
      "Eliminates labor law non-compliance fines and statutory violations.",
      "Enforces safety induction renewal before turnstile badge activation.",
      "Cross-verifies vendor invoices against biometric muster records.",
      "Real-time evacuation muster lists in event of plant emergency.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Functionalities & Platform Architecture",
  capabilitiesDesc:
    "Engineered to enforce zero-compromise security, compliance verification, and contractor transparency across heavy industrial sites.",
  capabilities: [
    {
      title: "Digital Onboarding & Credentialing",
      desc: "Verification of contractor licenses, statutory compliance documents (PF, ESI, insurance), and professional certifications.",
      icon: FileBadge,
      metric: "100% Verified",
    },
    {
      title: "Safety Induction & Training Records",
      desc: "Digital safety training modules, certification validity tracking, and site-specific permit-to-work approvals.",
      icon: ShieldCheck,
      metric: "Safety Certified",
    },
    {
      title: "Attendance & Access Control",
      desc: "Biometric and RFID-based gate entry integrated with valid safety inductions and active work orders.",
      icon: Fingerprint,
      metric: "Biometric Gates",
    },
    {
      title: "Productivity & KPI Monitoring",
      desc: "Tracking task completion, milestone achievements, and compliance with site safety protocols.",
      icon: BarChart4,
      metric: "Output Tracking",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Contractor Lifecycle Governance",
  workflowDesc:
    "From digital contractor vendor pre-enrollment to biometric turnstile validation and audited billing reconciliation.",
  workflowSteps: [
    {
      step: "01",
      title: "Vendor & Worker Pre-Enrollment",
      desc: "Vendors upload worker KYC, medical certificates, PF/ESI registrations, and skill credentials via portal.",
    },
    {
      step: "02",
      title: "Verification & Safety Induction",
      desc: "Compliance teams review documents while workers undergo digital safety modules and site hazard training.",
    },
    {
      step: "03",
      title: "Biometric Credential Issuance",
      desc: "Workers receive RFID smartcards or facial biometric enrollment tied to authorized gates and shift rosters.",
    },
    {
      step: "04",
      title: "Gate Entry & Shift Logging",
      desc: "Automated turnstiles reject entry if safety certificates have expired or shift schedules do not align.",
    },
    {
      step: "05",
      title: "Billing & Audit Reconciliation",
      desc: "Biometric timestamps validate contractor invoices, eliminating ghost labor and overbilling discrepancies.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Concrete statutory protection, productivity gains, and risk mitigation delivered across manufacturing plants and construction sites.",
  benefits: [
    {
      title: "Reduced Legal & Financial Risks",
      metric: "100% Compliant",
      desc: "Reduced legal, financial, and operational risks associated with third-party workforce management.",
    },
    {
      title: "Improved Site Safety",
      metric: "Zero Violations",
      desc: "Improved site safety through verification of training records and certifications before site entry.",
    },
    {
      title: "Streamlined Contractor Billing",
      metric: "Zero Ghost Hours",
      desc: "Streamlined contractor billing and transparent productivity tracking against biometric muster rolls.",
    },
    {
      title: "Greater Visibility & Control",
      metric: "Real-Time Roster",
      desc: "Greater visibility and control over contractor activities across industrial sites.",
    },
  ],

  relatedProducts: [
    {
      name: "Suraksha Safety Platform",
      badge: "Workplace & EHS Safety",
      desc: "Digitized incident reporting, safety inspections, and ISO compliance.",
      href: "/products/suraksha",
    },
    {
      name: "Workforce Management Platform",
      badge: "Rostering & Attendance",
      desc: "Unified employee scheduling, shift planning, and payroll integration.",
      href: "/products/workforce-management",
    },
    {
      name: "Work Order Management (WOMS)",
      badge: "Maintenance & Ticketing",
      desc: "End-to-end digital maintenance and field service tracking platform with SAP sync.",
      href: "/products/woms",
    },
  ],
};

function CWMSProductPage() {
  return <ProductDetailTemplate data={CWMS_DATA} />;
}

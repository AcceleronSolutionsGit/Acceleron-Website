import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldAlert,
  Flame,
  ClipboardCheck,
  GraduationCap,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/suraksha")({
  head: () => ({
    meta: [
      {
        title: "SURAKSHA - Industrial Safety Governance | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "SURAKSHA digital industrial safety management platform for incident reporting, Permit-to-Work (PTW) governance, safety audits, and ISO 45001 compliance.",
      },
    ],
  }),
  component: SurakshaProductPage,
});

const SURAKSHA_DATA: ProductDetailData = {
  badge: "PEOPLE SOLUTIONS • INDUSTRIAL SAFETY",
  title: "SURAKSHA",
  subtitle:
    "SURAKSHA is a digital industrial safety management solution designed to foster a proactive safety culture and strengthen compliance across plants, mines and project sites. By digitizing safety inspections, incident reporting and hazard identification, SURAKSHA helps organizations monitor workplace risks, improve safety governance and work towards their zero-harm objectives.",
  categoryTitle: "People Solutions",
  categoryHref: "/products/people-solutions",
  productName: "SURAKSHA",
  heroImage: "/products/featured-applications/Suraksha - Safety Application - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Industrial Safety Governance & Incident Management",
  overviewDesc:
    "SURAKSHA is designed with reference to ISO 45001 and applicable statutory industrial health and safety regulations, supporting structured compliance monitoring and audit readiness. By shifting from reactive incident handling to proactive hazard reporting, enterprises instill accountability from shop floor to the executive boardroom.",
  highlights: [
    {
      title: "ISO 45001 Aligned",
      desc: "Standardized EHS compliance & audits",
      icon: CheckCircle2,
    },
    {
      title: "Digital PTW Workflows",
      desc: "Hot work, height & confined spaces",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "SURAKSHA At A Glance",
    title: "Zero-Harm Workplace Safety",
    bullets: [
      "Instant near-miss and incident reporting with photo evidence.",
      "Eliminates hazardous paper permits with multi-stage digital authorizations.",
      "Tracks safety induction validity and daily toolbox meeting participation.",
      "Automated escalation triggers for unresolved CAPA action items.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Safety Modules",
  capabilitiesDesc:
    "Comprehensive digital governance designed to safeguard human life, maintain statutory compliance, and streamline safety audits.",
  capabilities: [
    {
      title: "Incident & Accident Reporting",
      desc: "Rapid digital logging of near-misses, unsafe acts and incidents, supported by automated escalation workflows.",
      icon: ShieldAlert,
      metric: "Instant Logging",
    },
    {
      title: "Permit-to-Work (PTW) Governance",
      desc: "Digital authorization workflows for high-risk activities such as hot work, confined space entry and working at height.",
      icon: Flame,
      metric: "Zero-Paper PTW",
    },
    {
      title: "Safety Audits & Inspections",
      desc: "Scheduled, checklist-based walkthroughs and audits linked to Corrective and Preventive Action (CAPA) tracking.",
      icon: ClipboardCheck,
      metric: "Closed-Loop CAPA",
    },
    {
      title: "Safety Training & Toolbox Talks",
      desc: "Digital record-keeping of mandatory safety inductions, toolbox meeting attendance and certification validity.",
      icon: GraduationCap,
      metric: "Induction Verified",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Zero-Harm Incident & PTW Flow",
  workflowDesc:
    "From real-time hazard identification on mobile devices to digital permit sign-off and continuous compliance auditing.",
  workflowSteps: [
    {
      step: "01",
      title: "Hazard / Incident Capture",
      desc: "Frontline worker logs unsafe condition, near-miss, or incident with photo proof and geo-location.",
    },
    {
      step: "02",
      title: "Automated Triage & Escalation",
      desc: "Safety officers receive immediate mobile alerts with standardized severity matrix scoring.",
    },
    {
      step: "03",
      title: "PTW Digital Clearance",
      desc: "High-risk tasks (hot work, confined space) undergo structured digital checklist verification and sign-off.",
    },
    {
      step: "04",
      title: "CAPA Assignment & Remediation",
      desc: "Corrective and preventive actions are routed to maintenance leads with SLA response countdowns.",
    },
    {
      step: "05",
      title: "Audit Sign-Off & ISO Reporting",
      desc: "Verified remediation closes the ticket and updates plant compliance dashboards and audit registries.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Proven safety leadership and statutory adherence delivered across high-consequence operational domains.",
  benefits: [
    {
      title: "Proactive Risk Reduction",
      metric: "Zero Harm Target",
      desc: "Proactive reporting and risk identification to help reduce workplace accidents and environmental hazards.",
    },
    {
      title: "Centralized Audit Trails",
      metric: "100% Traceable",
      desc: "Centralized digital audit trails for safety interventions, investigations and corrective actions.",
    },
    {
      title: "Greater Employee Confidence",
      metric: "High Safety Morale",
      desc: "Greater employee confidence through improved safety visibility, accountability and workplace practices.",
    },
    {
      title: "ISO 45001 & Statutory Readiness",
      metric: "ISO 45001 Ready",
      desc: "Continuous compliance monitoring aligned with ISO 45001 and national occupational safety regulations.",
    },
  ],

  relatedProducts: [
    {
      name: "Contractor Workforce Management (CWMS)",
      badge: "Contractor Safety & Gate",
      desc: "Enforce safety induction validity and biometric gate interlocks for contract workers.",
      href: "/products/cwms",
    },
    {
      name: "Workforce Management Platform",
      badge: "Rostering & Attendance",
      desc: "Unified employee scheduling, shift planning, and payroll integration.",
      href: "/products/workforce-management",
    },
    {
      name: "Quality Management System (QMS)",
      badge: "Quality & Compliance",
      desc: "Standardized SOPs, audit tracking, and ISO compliance across plant operations.",
      href: "/products/qms",
    },
  ],
};

function SurakshaProductPage() {
  return <ProductDetailTemplate data={SURAKSHA_DATA} />;
}

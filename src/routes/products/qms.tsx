import { createFileRoute } from "@tanstack/react-router";
import {
  ClipboardCheck,
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/qms")({
  head: () => ({
    meta: [
      {
        title: "QMS - Quality Management System | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise-grade Quality Management System (QMS) for standardized operating procedures, automated audit tracking, supplier QA, and CAPA workflows.",
      },
    ],
  }),
  component: QMSProductPage,
});

const QMS_DATA: ProductDetailData = {
  badge: "INDUSTRIAL SOLUTIONS • QUALITY MANAGEMENT",
  title: "Quality Management System (QMS)",
  subtitle:
    "Acceleron develops and implements enterprise-grade Quality Management Systems (QMS) designed to help organizations uphold international quality standards, strengthen compliance, and improve process efficiency. Our solutions provide a structured framework for managing quality processes, ensuring audit readiness, and maintaining consistent standards across business operations.",
  categoryTitle: "Industrial Solutions",
  categoryHref: "/products/industrial-solutions",
  productName: "QMS",
  heroImage: "/products/featured-applications/Quality Management System  - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Structured Quality Governance Built for Industrial Precision",
  overviewDesc:
    "Acceleron configures QMS solutions around each client's operational structure, quality requirements, and compliance obligations. From manufacturing and rebuilding facilities to distributed service operations, the platform establishes standardized quality processes, centralized documentation, and consistent monitoring across locations.",
  highlights: [
    {
      title: "Zero Defect Architecture",
      desc: "Standardized SOPs & automated CAPA",
      icon: CheckCircle2,
    },
    {
      title: "ISO & Audit Ready",
      desc: "1-click audit compliance logs",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "QMS At A Glance",
    title: "Transforming Workshop & Plant Quality",
    bullets: [
      "Eliminates paper checklists and untracked assembly defects.",
      "Provides continuous incoming supplier inspection protocols.",
      "Automates CAPA workflows linked to root-cause analysis.",
      "Seamless integration with SAP ECC, S/4HANA, and plant MES.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Modules",
  capabilitiesTitle: "Core Capabilities & Functional Modules",
  capabilitiesDesc:
    "Everything required to enforce rigorous quality standards across multi-location manufacturing and workshop facilities.",
  capabilities: [
    {
      title: "Standard Operating Procedures (SOPs)",
      desc: "Centralized digital repositories for process guidelines, engineering drawings, and compliance manuals, accessible across operational locations.",
      icon: ClipboardCheck,
      metric: "Role-Based Access",
    },
    {
      title: "Audit & Compliance Tracking",
      desc: "Automated scheduling, execution, and monitoring of internal and external quality audits, supported by corrective and preventive action (CAPA) workflows.",
      icon: ShieldCheck,
      metric: "Closed-Loop CAPA",
    },
    {
      title: "Supplier Quality Assurance",
      desc: "Structured incoming inspection protocols, vendor grading metrics, and performance scorecards to maintain raw material and component quality.",
      icon: Award,
      metric: "Vendor Scorecards",
    },
    {
      title: "Customer Feedback & Resolution",
      desc: "Integrated feedback management linked to root-cause analysis, enabling systematic issue resolution and continuous improvement.",
      icon: Users,
      metric: "360° Quality Loop",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "How the QMS Platform Works",
  workflowDesc:
    "A structured 4-step execution flow transforming incoming parts inspection into certified quality sign-offs.",
  workflowSteps: [
    {
      step: "01",
      title: "SOP Governance",
      desc: "Access digital process manuals, assembly drawings, and approved quality benchmarks.",
    },
    {
      step: "02",
      title: "Inspection & Checklists",
      desc: "Floor technicians execute guided digital inspections on tablets with barcode/RFID verification.",
    },
    {
      step: "03",
      title: "Automated CAPA & Triage",
      desc: "Non-conformances automatically trigger root-cause analysis, rework tickets, and supervisor reviews.",
    },
    {
      step: "04",
      title: "ERP Sign-Off & Analytics",
      desc: "Quality clearance certificates sync with SAP/ERP while live dashboards inform leadership.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Proven outcomes delivered across manufacturing plants, rebuild facilities, and heavy industrial operations.",
  benefits: [
    {
      title: "Reduced Defect Rates",
      metric: "Zero Defect Focus",
      desc: "Significant reduction in operational rework through standardized digital quality checklists.",
    },
    {
      title: "Audit Readiness",
      metric: "100% Compliant",
      desc: "Always-ready internal and external compliance across manufacturing and service operations.",
    },
    {
      title: "End-to-End Visibility",
      metric: "Real-Time",
      desc: "Comprehensive visibility into quality performance, supplier standards, and corrective actions.",
    },
    {
      title: "Customer Confidence",
      metric: "High Trust",
      desc: "Consistent product and service delivery backed by structured CAPA and ISO governance.",
    },
  ],

  relatedProducts: [
    {
      name: "Work Order Management (WOMS)",
      badge: "Maintenance & Ticketing",
      desc: "End-to-end digital maintenance and field service tracking platform with SAP sync.",
      href: "/products/woms",
    },
    {
      name: "Inplant Logistics",
      badge: "Material & Fleet Flow",
      desc: "Intelligent material flow and line-side replenishment for manufacturing plants.",
      href: "/products/inplant-logistics",
    },
    {
      name: "Tyre Health Management",
      badge: "Fleet Telematics",
      desc: "Sensor-based TPMS and tread wear predictive analytics for heavy equipment.",
      href: "/products/tyre-health",
    },
  ],
};

function QMSProductPage() {
  return <ProductDetailTemplate data={QMS_DATA} />;
}

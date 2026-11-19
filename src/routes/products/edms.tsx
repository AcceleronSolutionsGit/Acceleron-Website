import { createFileRoute } from "@tanstack/react-router";
import {
  Database,
  Search,
  History,
  Lock,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/edms")({
  head: () => ({
    meta: [
      {
        title: "E-Document Management System (EDMS) | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise E-Document Management System (EDMS) for secure cloud-enabled digital archiving, OCR search indexing, version control, and regulatory document governance.",
      },
    ],
  }),
  component: EDMSProductPage,
});

const EDMS_DATA: ProductDetailData = {
  badge: "OFFICE DIGITIZATION • DOCUMENT MANAGEMENT",
  title: "E-Document Management System (EDMS)",
  subtitle:
    "The E-Document Management System (EDMS) is a secure, cloud-enabled platform designed to centralize enterprise document creation, storage, indexing and retrieval. By replacing physical filing systems and disorganized shared drives with a structured digital repository, EDMS enables authorized personnel to access verified documents quickly while maintaining robust security controls.",
  categoryTitle: "Office Digitization",
  categoryHref: "/products/office-digitization",
  productName: "EDMS",
  heroImage: "/products/featured-applications/E-Document Managemnt - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Secure Digital Archiving & Instant Retrieval",
  overviewDesc:
    "Acceleron's EDMS supports data protection and document governance requirements, helping organizations maintain organized records and improve audit readiness for internal and external audits. By structuring enterprise knowledge in an encrypted cloud repository, critical assets are protected from loss, disaster, or unauthorized access.",
  highlights: [
    {
      title: "Deep OCR Search",
      desc: "Full-text search inside scanned PDFs & CAD",
      icon: CheckCircle2,
    },
    {
      title: "Audit & Version History",
      desc: "Immutable logs of edits & downloads",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "EDMS At A Glance",
    title: "Transforming Document Archiving",
    bullets: [
      "Eliminates paper records and physical filing space overhead.",
      "Locates any drawing, contract, or policy in under 3 seconds.",
      "Controls versions strictly to prevent outdated drawing fabrication.",
      "Bank-grade encryption meeting ISO 27001 and GDPR data mandates.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Repository Architecture",
  capabilitiesDesc:
    "Built to handle petabytes of technical documentation, engineering drawings, and regulatory records with millisecond retrieval.",
  capabilities: [
    {
      title: "Centralized Digital Repository",
      desc: "Secure storage for organizational documents, standard operating procedures, contracts, supplier files, and engineering blueprints.",
      icon: Database,
      metric: "Encrypted Cloud Vault",
    },
    {
      title: "Advanced Search & Indexing",
      desc: "Optical Character Recognition (OCR) and rich metadata tagging enable fast, accurate full-text document retrieval inside scanned PDFs.",
      icon: Search,
      metric: "<3 Sec Retrieval",
    },
    {
      title: "Version Control & Audit Trails",
      desc: "Comprehensive tracking of document modifications, checkout histories, and access logs to maintain version integrity and accountability.",
      icon: History,
      metric: "Tamper-Evident Logs",
    },
    {
      title: "Granular Access Permissions",
      desc: "Role-based security controls (RBAC) and watermarking help protect sensitive corporate intellectual property and confidential files.",
      icon: Lock,
      metric: "Role-Based Security",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Digital Archival & Lifecycle Workflow",
  workflowDesc:
    "From multi-source ingestion to deep OCR indexing, role-based access checks, checkout version control, and statutory archival retention.",
  workflowSteps: [
    {
      step: "01",
      title: "Multi-Source Document Ingestion",
      desc: "Bulk scanner feeds, email attachments, CAD engineering files, and digital forms captured into secure vaults.",
    },
    {
      step: "02",
      title: "OCR & Metadata Indexing",
      desc: "Automated OCR engines index every word within scanned files, extracting key tags, authors, and dates.",
    },
    {
      step: "03",
      title: "Role-Based Access Enforcement",
      desc: "Granular permission models enforce read, edit, print, or watermark privileges based on employee role.",
    },
    {
      step: "04",
      title: "Version Control & Review",
      desc: "Check-in/check-out mechanisms prevent file collision while logging all annotations and approvals.",
    },
    {
      step: "05",
      title: "Statutory Archival & Retention",
      desc: "Automated retention policies preserve records for statutory durations (e.g. 7-10 years) for audit readiness.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Drastic space and search time savings coupled with rock-solid compliance peace-of-mind.",
  benefits: [
    {
      title: "Eliminates Paper-Based Filing",
      metric: "Zero Paper Waste",
      desc: "Eliminates paper-based filing costs, warehouse storage fees, and the overhead associated with misplaced records.",
    },
    {
      title: "Rapid Information Retrieval",
      metric: "Instant Search",
      desc: "Enables instant information retrieval across millions of pages, boosting workforce productivity.",
    },
    {
      title: "Robust Document Security",
      metric: "ISO 27001 Aligned",
      desc: "Strengthens document security, intellectual property privacy, and granular role-based encryption.",
    },
    {
      title: "Audit & Governance Readiness",
      metric: "100% Traceable",
      desc: "Supports regulatory compliance and audit readiness through structured lifecycle retention schedules.",
    },
  ],

  relatedProducts: [
    {
      name: "AccelEdge AI Engine",
      badge: "Cognitive Document AI",
      desc: "Cognitive document extraction, purchase order parsing, and OCR processing.",
      href: "/products/acceledge-ai",
    },
    {
      name: "Approval Management System",
      badge: "Workflow Approvals",
      desc: "Automate financial sign-offs, payment authorizations, and delegation-of-authority matrices.",
      href: "/products/approval-management",
    },
    {
      name: "Supplier Collaboration Portal",
      badge: "Vendor Management",
      desc: "Digitize vendor onboarding, invoice submissions, and payment settlement tracking.",
      href: "/products/supplier-portal",
    },
  ],
};

function EDMSProductPage() {
  return <ProductDetailTemplate data={EDMS_DATA} />;
}

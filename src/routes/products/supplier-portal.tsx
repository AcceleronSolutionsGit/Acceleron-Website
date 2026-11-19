import { createFileRoute } from "@tanstack/react-router";
import {
  FileSpreadsheet,
  Receipt,
  Award,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/supplier-portal")({
  head: () => ({
    meta: [
      {
        title:
          "Supplier Portal - Collaborative Vendor Management | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Supplier Portal for collaborative vendor management, digital PO tracking, self-service e-invoicing, vendor scorecards, and ERP supply chain synchronization.",
      },
    ],
  }),
  component: SupplierPortalProductPage,
});

const SUPPLIER_PORTAL_DATA: ProductDetailData = {
  badge: "OFFICE DIGITIZATION • SUPPLIER COLLABORATION",
  title: "Supplier Portal – Collaborative Vendor Management",
  subtitle:
    "The Supplier Portal is a centralized B2B collaboration platform designed to streamline interactions between enterprise procurement teams and external vendors. By digitizing purchase orders, invoice submissions, delivery tracking and performance scorecards, the platform promotes transparency, operational efficiency and stronger supply chain partnerships.",
  categoryTitle: "Office Digitization",
  categoryHref: "/products/office-digitization",
  productName: "Supplier Portal",
  heroImage: "/products/featured-applications/Supplier Managemnt Portal - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Collaborative Vendor Management & Procurement Synchronization",
  overviewDesc:
    "Acceleron's Supplier Portal integrates with ERP procurement and accounts payable modules to enable end-to-end supply chain synchronization and maintain consistent procurement records. By establishing a single digital channel for vendors to acknowledge orders, upload invoices, and track payments, enterprises eliminate administrative friction.",
  highlights: [
    {
      title: "ERP Procurement Synced",
      desc: "Automated PO release & 3-way matching",
      icon: CheckCircle2,
    },
    {
      title: "Self-Service Invoicing",
      desc: "Vendors view live payment statuses 24/7",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "Supplier Portal At A Glance",
    title: "Transforming Vendor Collaboration",
    bullets: [
      "Eliminates endless phone calls and emails inquiring about invoice statuses.",
      "Enables instant online PO acknowledgment and delivery revisions.",
      "Automates 3-way matching between PO, GRN, and vendor tax bills.",
      "Ranks vendors with objective on-time delivery and defect scorecards.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Supplier Portal Modules",
  capabilitiesDesc:
    "Designed for multi-tier industrial supply chains, contract manufacturing partners, and high-volume procurement teams.",
  capabilities: [
    {
      title: "Digital Purchase Order (PO) Management",
      desc: "Instant vendor notifications, online PO acknowledgements, amendment logs, and revision tracking.",
      icon: FileSpreadsheet,
      metric: "Instant PO Acknowledgment",
    },
    {
      title: "Self-Service Invoice Submission",
      desc: "A streamlined e-invoicing interface enabling vendors to submit bills, attach supporting Goods Receipt Notes (GRNs) and track payment statuses.",
      icon: Receipt,
      metric: "Automated 3-Way Match",
    },
    {
      title: "Vendor Performance Scorecards",
      desc: "Objective evaluation metrics covering on-time delivery rates, quality defect counts, and pricing competitiveness.",
      icon: Award,
      metric: "Objective Vendor Ratings",
    },
    {
      title: "Secure Collaboration & RFQ",
      desc: "Centralized messaging, technical drawing sharing, and Request for Quotation (RFQ) competitive bidding workflows.",
      icon: MessageSquare,
      metric: "Digital RFQ Bidding",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Automated Procure-to-Pay Vendor Cycle",
  workflowDesc:
    "From electronic PO transmission to delivery dispatch notices, warehouse goods receipt, automated 3-way invoice matching, and payment release.",
  workflowSteps: [
    {
      step: "01",
      title: "Digital PO Transmission",
      desc: "Procurement releases purchase orders from SAP/ERP directly to the supplier portal with instant alerts.",
    },
    {
      step: "02",
      title: "Vendor Acknowledgment & ASN",
      desc: "Vendor confirms delivery schedule and transmits Advanced Shipping Notices (ASN) with packing lists.",
    },
    {
      step: "03",
      title: "Goods Receipt & Quality Inspection",
      desc: "Plant warehouse logs receipt of goods (GRN) and links quality inspection reports digitally.",
    },
    {
      step: "04",
      title: "Self-Service Invoice Matching",
      desc: "Vendor uploads tax invoice; system performs automated 3-way matching against PO and approved GRN.",
    },
    {
      step: "05",
      title: "Payment Release & Scorecard Update",
      desc: "Accounts payable clears payment electronically, while delivery accuracy updates the vendor's scorecard.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Drastic reduction in supplier disputes, faster cycle times, and automated invoice verification.",
  benefits: [
    {
      title: "Reduced Procurement Overhead",
      metric: "-60% Inquiries",
      desc: "Reduced vendor status inquiries and procurement-related administrative workload across buying teams.",
    },
    {
      title: "Faster Invoice Reconciliation",
      metric: "Faster Payments",
      desc: "Faster invoice processing, fewer discrepancies, and accelerated payment reconciliation cycles.",
    },
    {
      title: "Stronger Supplier Relationships",
      metric: "High Partner Trust",
      desc: "Stronger supplier relationships through complete operational transparency and streamlined collaboration.",
    },
    {
      title: "ERP Supply Chain Synchronization",
      metric: "Zero Discrepancies",
      desc: "Direct integration with ERP procurement and accounts payable modules to maintain consistent records.",
    },
  ],

  relatedProducts: [
    {
      name: "Approval Management System",
      badge: "Workflow Approvals",
      desc: "Automate financial sign-offs, payment authorizations, and delegation-of-authority matrices.",
      href: "/products/approval-management",
    },
    {
      name: "EDMS - Electronic Document System",
      badge: "Document Lifecycle",
      desc: "Secure document repository, role-based access, and lifecycle archives.",
      href: "/products/edms",
    },
    {
      name: "Treasury Management System",
      badge: "Multi-Bank Liquidity",
      desc: "Centralize corporate banking, cash flows, and automated fund transfers.",
      href: "/products/treasury-management",
    },
  ],
};

function SupplierPortalProductPage() {
  return <ProductDetailTemplate data={SUPPLIER_PORTAL_DATA} />;
}

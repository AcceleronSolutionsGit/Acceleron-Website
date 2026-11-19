import { createFileRoute } from "@tanstack/react-router";
import {
  GitBranch,
  Smartphone,
  Timer,
  History,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/approval-management")({
  head: () => ({
    meta: [
      {
        title: "Approval Management System (AMS) | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Approval Management System (AMS) for dynamic workflow routing, mobile sign-offs, bottleneck SLA tracking, and audit-ready governance.",
      },
    ],
  }),
  component: ApprovalManagementProductPage,
});

const APPROVAL_MANAGEMENT_DATA: ProductDetailData = {
  badge: "OFFICE DIGITIZATION • WORKFLOW APPROVALS",
  title: "Approval Management System (AMS)",
  subtitle:
    "The Approval Management System (AMS) is an enterprise workflow automation platform designed to simplify internal decision-making and reduce bottlenecks, delays and paper-based processes. By digitizing approval hierarchies, delegation rules and multi-level sign-offs, the platform enables corporate requests—from capital expenditure proposals to operational policy changes—to move through defined workflows with greater efficiency, transparency and traceability.",
  categoryTitle: "Office Digitization",
  categoryHref: "/products/office-digitization",
  productName: "Approval Management",
  heroImage: "/products/featured-applications/Approval Management Syetem - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Streamlining Enterprise Workflows & Multi-Tier Sign-offs",
  overviewDesc:
    "Acceleron's AMS integrates with ERP, HRMS, and financial software to trigger relevant downstream processes once approvals are finalized, ensuring smoother coordination across enterprise functions. It completely eliminates lost email threads, paper chasing, and opaque decision delays.",
  highlights: [
    {
      title: "ERP & HRMS Synced",
      desc: "Automated trigger upon final sign-off",
      icon: CheckCircle2,
    },
    {
      title: "DOA Matrix Governance",
      desc: "Enforces delegations of authority strictly",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "AMS At A Glance",
    title: "Transforming Corporate Approvals",
    bullets: [
      "Eliminates slow, lost paper memos and unstructured email approvals.",
      "Enforces delegation-of-authority matrices based on capex limits.",
      "Enables instant mobile reviews with full supporting documents.",
      "Provides unalterable audit trails for internal and external audits.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Workflow Architecture",
  capabilitiesDesc:
    "Designed to handle complex multi-entity approval trees, automated escalation paths, and mission-critical capex governance.",
  capabilities: [
    {
      title: "Dynamic Workflow Designer",
      desc: "Flexible configuration of approval routes based on departmental requirements, financial thresholds and organizational hierarchies.",
      icon: GitBranch,
      metric: "Custom Hierarchies",
    },
    {
      title: "Mobile & Web Approvals",
      desc: "Instant notifications and convenient approval capabilities, enabling executives and managers to review and process requests remotely.",
      icon: Smartphone,
      metric: "One-Click Sign-off",
    },
    {
      title: "Bottleneck & SLA Tracking",
      desc: "Real-time monitoring of pending approvals, supported by automated reminders and escalation triggers to help minimize delays.",
      icon: Timer,
      metric: "Zero Bottlenecks",
    },
    {
      title: "Complete Audit Trail",
      desc: "Comprehensive logging of actions, timestamps, comments and approval decisions to support compliance and governance reviews.",
      icon: History,
      metric: "100% Traceable",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Automated Governance Flow",
  workflowDesc:
    "From initial capex request logging to dynamic hierarchical routing, mobile executive review, automated SLA countdowns, and ERP execution.",
  workflowSteps: [
    {
      step: "01",
      title: "Request Initiation",
      desc: "Employee initiates capex request, policy deviation, or purchase requisition with digital attachments.",
    },
    {
      step: "02",
      title: "Hierarchical Routing",
      desc: "Rules engine directs request along defined delegation-of-authority matrix based on financial thresholds.",
    },
    {
      step: "03",
      title: "Notification & Mobile Review",
      desc: "Authorizers receive push alerts, view summary dossiers, and approve or reject with comments.",
    },
    {
      step: "04",
      title: "Escalation & SLA Countdown",
      desc: "Automated countdown alerts re-route stalled requests to designated secondary delegates.",
    },
    {
      step: "05",
      title: "ERP & Downstream Trigger",
      desc: "Final authorization automatically releases purchase orders, contract awards, or ledger allocations in ERP.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Accelerated decision velocity and enhanced risk oversight across corporate and plant management.",
  benefits: [
    {
      title: "Accelerated Approval Cycles",
      metric: "-75% Cycle Time",
      desc: "Reduces approval cycle times and administrative delays across corporate and plant requests.",
    },
    {
      title: "Transparency & Accountability",
      metric: "Total Visibility",
      desc: "Improves transparency and accountability across departmental decision-making and DOA policies.",
    },
    {
      title: "Strengthened Governance",
      metric: "Audit-Ready",
      desc: "Strengthens governance and audit readiness through centralized, tamper-evident digital records.",
    },
    {
      title: "Seamless ERP Coordination",
      metric: "Instant Handshake",
      desc: "Automatically triggers downstream financial and procurement actions upon final executive sign-off.",
    },
  ],

  relatedProducts: [
    {
      name: "Treasury Management System",
      badge: "Multi-Bank Liquidity",
      desc: "Centralize corporate banking, cash flows, and automated fund transfers.",
      href: "/products/treasury-management",
    },
    {
      name: "AccelEdge AI Engine",
      badge: "Intelligent Document AI",
      desc: "Cognitive document extraction, purchase order parsing, and OCR processing.",
      href: "/products/acceledge-ai",
    },
    {
      name: "EDMS - Electronic Document System",
      badge: "Document Lifecycle",
      desc: "Secure document repository, role-based access, and lifecycle archives.",
      href: "/products/edms",
    },
  ],
};

function ApprovalManagementProductPage() {
  return <ProductDetailTemplate data={APPROVAL_MANAGEMENT_DATA} />;
}

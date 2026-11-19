import { createFileRoute } from "@tanstack/react-router";
import {
  FileScan,
  TrendingUp,
  Bot,
  Workflow,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/acceledge-ai")({
  head: () => ({
    meta: [
      {
        title:
          "AccelEdge.ai - Intelligent Automation & Cognitive AI | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "AccelEdge.ai is an enterprise artificial intelligence and cognitive automation framework combining IDP, predictive operational analytics, process mining, and cognitive virtual assistants.",
      },
    ],
  }),
  component: AccelEdgeAIProductPage,
});

const ACCELEDGE_AI_DATA: ProductDetailData = {
  badge: "OFFICE DIGITIZATION • COGNITIVE AI",
  title: "AccelEdge.ai – Intelligent Automation Framework",
  subtitle:
    "AccelEdge.ai is an artificial intelligence and cognitive automation framework designed to bring intelligence into enterprise operations. By combining machine learning, natural language processing and predictive analytics, the platform transforms enterprise data into actionable insights while automating complex, information-intensive tasks.",
  categoryTitle: "Office Digitization",
  categoryHref: "/products/office-digitization",
  productName: "AccelEdge AI",
  heroImage: "/products/featured-applications/AccelEdge AI - AI Governance - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Bringing Applied Intelligence into Mission-Critical Operations",
  overviewDesc:
    "AccelEdge.ai enables organizations to move beyond reactive management towards proactive, insight-led and data-driven decision-making. By uniting computer vision for document processing, NLP for enterprise knowledge retrieval, and predictive machine learning, it turns dark enterprise data into a competitive moat.",
  highlights: [
    {
      title: "Computer Vision & IDP",
      desc: "Automated tabular invoice extraction",
      icon: CheckCircle2,
    },
    {
      title: "Process Mining Insights",
      desc: "Detects workflow drag & bottlenecks",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "AccelEdge.ai At A Glance",
    title: "Transforming Operational AI",
    bullets: [
      "Eliminates 80% of repetitive data entry across accounting & logistics.",
      "Predicts heavy machinery component wear and maintenance intervals.",
      "Grounds enterprise virtual assistants strictly on company SOPs and data.",
      "Native connectors to SAP ECC, S/4HANA, Zoho, and legacy SQL cores.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Cognitive Architecture",
  capabilitiesDesc:
    "Industrial-grade machine learning models and cognitive automation pipelines tailored for enterprise execution.",
  capabilities: [
    {
      title: "Intelligent Document Processing (IDP)",
      desc: "Automated extraction, classification and validation of data from unstructured documents, including invoices, customs forms, and technical contracts.",
      icon: FileScan,
      metric: "99%+ Accuracy",
    },
    {
      title: "Predictive Operational Analytics",
      desc: "Advanced AI models that help forecast equipment failures, parts demand fluctuations, and potential supply chain bottlenecks.",
      icon: TrendingUp,
      metric: "Predictive Uptime",
    },
    {
      title: "Cognitive Virtual Assistants",
      desc: "Intelligent conversational interfaces that provide employees and customers with convenient access to enterprise knowledge, manuals, and support.",
      icon: Bot,
      metric: "24/7 Cognitive Support",
    },
    {
      title: "Process Mining & Optimization",
      desc: "AI-driven discovery and analysis of workflow inefficiencies, helping identify opportunities for continuous process improvement and cycle-time reduction.",
      icon: Workflow,
      metric: "Continuous Kaizen",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Cognitive Ingestion & Execution Pipeline",
  workflowDesc:
    "From raw unstructured document ingestion to deep neural parsing, ERP master cross-validation, anomaly modeling, and automated ledger writes.",
  workflowSteps: [
    {
      step: "01",
      title: "Unstructured Data Ingestion",
      desc: "Invoices, paper scans, engineering manuals, sensory telemetry, and contracts ingested across touchpoints.",
    },
    {
      step: "02",
      title: "Cognitive Parsing & Extraction",
      desc: "Deep neural models classify documents, extract tabular line items, and validate entity fields with OCR.",
    },
    {
      step: "03",
      title: "Enterprise Master Validation",
      desc: "Extracted data cross-referenced against ERP purchase orders, vendor registers, and statutory tax rules.",
    },
    {
      step: "04",
      title: "Predictive AI & Anomaly Flagging",
      desc: "Predictive models detect operational anomalies, demand trends, and failure patterns before disruptions happen.",
    },
    {
      step: "05",
      title: "Automated Action & ERP Execution",
      desc: "Clean data writes directly to core ERP tables, while cognitive agents handle complex employee and client queries.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Dramatic labor overhead reduction and operational speed enhancements verified across enterprise deployments.",
  benefits: [
    {
      title: "Automated Document Processing",
      metric: "-80% Data Entry",
      desc: "Reduces manual data entry and repetitive information-processing tasks through automated cognitive document extraction.",
    },
    {
      title: "Informed Decision-Making",
      metric: "Insight-Led Ops",
      desc: "Supports informed, proactive decision-making through predictive operational insights and demand forecasting.",
    },
    {
      title: "Operational Agility & Scale",
      metric: "Cognitive Scale",
      desc: "Improves organizational agility and creates opportunities for continuous innovation across enterprise business functions.",
    },
    {
      title: "Continuous Workflow Optimization",
      metric: "Zero Bottlenecks",
      desc: "Process mining algorithms identify hidden operational friction, unblocking cross-departmental bottlenecks.",
    },
  ],

  relatedProducts: [
    {
      name: "EDMS - Electronic Document System",
      badge: "Document Lifecycle",
      desc: "Secure document repository, role-based access, and lifecycle archives.",
      href: "/products/edms",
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

function AccelEdgeAIProductPage() {
  return <ProductDetailTemplate data={ACCELEDGE_AI_DATA} />;
}

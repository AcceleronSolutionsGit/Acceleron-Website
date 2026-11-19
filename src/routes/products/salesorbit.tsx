import { createFileRoute } from "@tanstack/react-router";
import {
  Target,
  BarChart3,
  CalendarCheck,
  Smartphone,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/salesorbit")({
  head: () => ({
    meta: [
      {
        title:
          "SalesOrbit - Intelligent Sales Pipeline & CRM Platform | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "SalesOrbit is an advanced sales automation and CRM platform designed for industrial equipment, capital goods, and enterprise B2B sales pipelines.",
      },
    ],
  }),
  component: SalesOrbitProductPage,
});

const SALESORBIT_DATA: ProductDetailData = {
  badge: "CX SOLUTIONS • SALES CRM",
  title: "SalesOrbit – Intelligent Sales Pipeline & CRM Platform",
  subtitle:
    "SalesOrbit is an advanced sales automation and Customer Relationship Management (CRM) platform designed for industrial solutions, heavy equipment and enterprise B2B sales. It enables sales teams to track leads, manage opportunities, forecast revenue and nurture client relationships across every stage of the sales cycle.",
  categoryTitle: "CX Solutions",
  categoryHref: "/products/cx-solutions",
  productName: "SalesOrbit",
  heroImage: "/products/featured-applications/SalesOrbit - AI Powered Sales Journey Plan - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Architected for Complex Industrial & B2B Sales Cycles",
  overviewDesc:
    "SalesOrbit integrates with quotation engines, ERP billing systems, and marketing automation tools to provide unified customer intelligence and streamline sales processes. Tailored for multi-stakeholder capital equipment evaluations, it gives enterprise sales teams total control from initial prospect discovery to final contract execution.",
  highlights: [
    {
      title: "ERP & CPQ Integrated",
      desc: "Seamless handoff from quote to active order",
      icon: CheckCircle2,
    },
    {
      title: "Predictive Win Analytics",
      desc: "Data-driven probability & revenue modeling",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "SalesOrbit At A Glance",
    title: "Accelerating Enterprise Deals",
    bullets: [
      "Eliminates pipeline blind spots across regional sales territories.",
      "Standardizes multi-stage approvals for tender bids and custom discounts.",
      "Mobile CRM gives reps immediate access to client equipment portfolios.",
      "Provides executive leadership with reliable, weighted revenue forecasts.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & CRM Modules",
  capabilitiesDesc:
    "Purpose-built tools for long-cycle capital machinery sales, distributor territory oversight, and executive revenue intelligence.",
  capabilities: [
    {
      title: "Lead & Opportunity Management",
      desc: "Centralized tracking of inbound inquiries, tender bids, and sales pipelines, supported by customizable stage milestones.",
      icon: Target,
      metric: "Stage Governance",
    },
    {
      title: "Sales Forecasting & Analytics",
      desc: "Predictive analytics delivering data-driven revenue projections, weighted pipeline values, and insights into win/loss ratios.",
      icon: BarChart3,
      metric: "Predictive Forecasts",
    },
    {
      title: "Activity & Task Coordination",
      desc: "Automated scheduling of client meetings, follow-ups, tender submission deadlines, and proposal milestones for sales reps.",
      icon: CalendarCheck,
      metric: "Automated Follow-ups",
    },
    {
      title: "Mobile Field Sales Access",
      desc: "Mobile CRM capabilities enabling sales executives to update pipeline statuses, check inventory, and access client profiles during client visits.",
      icon: Smartphone,
      metric: "Field Agile CRM",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step B2B Enterprise Deal Lifecycle",
  workflowDesc:
    "From RFP inquiry ingestion to deal qualification, CPQ proposal generation, commercial negotiations, and automated ERP booking.",
  workflowSteps: [
    {
      step: "01",
      title: "Lead & Tender Ingestion",
      desc: "Inquiries from RFP portals, industrial expos, website requests, and distributor networks ingested.",
    },
    {
      step: "02",
      title: "Qualification & Stage Scoping",
      desc: "Technical specs, budget authority, and client purchase timelines evaluated against pipeline criteria.",
    },
    {
      step: "03",
      title: "CPQ Proposal Generation",
      desc: "Configure-Price-Quote engine generates customized commercial bids factoring in equipment options and financing.",
    },
    {
      step: "04",
      title: "Deal Negotiation & Forecasting",
      desc: "Interactive deal staging updates weighted forecasts and triggers management review for high-value bids.",
    },
    {
      step: "05",
      title: "Order Award & ERP Booking",
      desc: "Contract signed, customer PO recorded, and order automatically transferred to ERP manufacturing/dispatch.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Verified pipeline conversion acceleration and revenue predictability delivered across enterprise industrial sales teams.",
  benefits: [
    {
      title: "Faster Sales Cycles",
      metric: "+28% Conversion",
      desc: "Faster sales cycles and improved lead conversion opportunities through proactive pipeline alerts.",
    },
    {
      title: "Pipeline Visibility & Health",
      metric: "Live Forecasting",
      desc: "Greater visibility into team performance, weighted pipeline health, and accurate quarterly revenue forecasts.",
    },
    {
      title: "Relationship Continuity",
      metric: "360° Account View",
      desc: "Stronger customer relationship continuity through centralized interaction histories, equipment ownership, and past quotes.",
    },
    {
      title: "Streamlined ERP Handoff",
      metric: "Zero Friction",
      desc: "Won deals automatically feed into ERP order management, billing systems, and project delivery schedules.",
    },
  ],

  relatedProducts: [
    {
      name: "Vanijya Billing & Invoicing",
      badge: "Commercial O2C",
      desc: "Commercial transaction and automated billing platform integrated with core ERP.",
      href: "/products/vanijya",
    },
    {
      name: "iFMS Field Management",
      badge: "Service Dispatch",
      desc: "Intelligent field service dispatch, mobile job cards, and equipment telemetry.",
      href: "/products/ifms",
    },
    {
      name: "Samriddhi Customer Loyalty",
      badge: "Customer CX & Loyalty",
      desc: "Reward points accrual and redemption integrated directly with checkout billing.",
      href: "/products/samriddhi",
    },
  ],
};

function SalesOrbitProductPage() {
  return <ProductDetailTemplate data={SALESORBIT_DATA} />;
}

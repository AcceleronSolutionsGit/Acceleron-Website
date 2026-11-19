import { createFileRoute } from "@tanstack/react-router";
import {
  MapPin,
  Compass,
  CheckCircle2,
  BarChart3,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/pjp")({
  head: () => ({
    meta: [
      {
        title:
          "PJP & Route Optimization - Field Force Management | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Automated Route Optimization and Permanent Journey Plan (PJP) platform empowering sales and field service teams with GPS check-ins, dynamic routing, and anti-fraud mileage audits.",
      },
    ],
  }),
  component: PJPProductPage,
});

const PJP_DATA: ProductDetailData = {
  badge: "CX SOLUTIONS • FIELD FORCE & ROUTE PLANNING",
  title: "PJP & Field Force Management",
  subtitle:
    "Empower sales representatives and field engineering teams with GPS-backed journey plans, automated dealer check-ins, dynamic exception handling, and real-time field performance reporting.",
  categoryTitle: "CX Solutions",
  categoryHref: "/products/cx-solutions",
  productName: "PJP / Route Optimization",
  heroImage: "/products/featured-applications/Intelligent Feild Service Management.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Automated Route Optimization & Real-Time Field Execution",
  overviewDesc:
    "Sales representatives lose valuable hours planning travel itineraries while managers suffer from manual mileage fraud, uneven dealer coverage, and lack of real-time market visibility. Acceleron's PJP platform maps optimized travel corridors, validates agent physical presence through geo-fenced check-ins, and synchronizes field visit intelligence directly into ERP CRM pipelines.",
  highlights: [
    {
      title: "Geo-Fenced Check-Ins",
      desc: "Strict presence verification & anti-fraud",
      icon: CheckCircle2,
    },
    {
      title: "AI Route Optimization",
      desc: "Minimizes transit time & fuel expenses",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "PJP At A Glance",
    title: "Transforming Field Sales Operations",
    bullets: [
      "Eliminates fake mileage claims and manual attendance logs.",
      "Dynamically optimizes daily client itineraries based on route traffic.",
      "Enables instant on-ground visit exception requests and approvals.",
      "Pushes customer visit notes directly into SalesOrbit CRM pipelines.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Telematics Modules",
  capabilitiesDesc:
    "Field-proven tools enabling territory managers and on-ground teams to maximize client face-time and eliminate operational friction.",
  capabilities: [
    {
      title: "Verify Visit Check-Ins",
      desc: "GPS tracking combined with strict geo-fenced validation prevents fake visit reporting and ensures physical customer engagement.",
      icon: MapPin,
      metric: "Strict Geo-Fence",
    },
    {
      title: "Dynamic Exception Handling",
      desc: "On-ground agents can instantly reschedule visits, log customer unavailability, and request real-time approvals from managers.",
      icon: Compass,
      metric: "Instant Approvals",
    },
    {
      title: "Performance Dashboards",
      desc: "Gives managers immediate analytical visibility into territory coverage, quota achievements, and individual rep productivity.",
      icon: BarChart3,
      metric: "Live P&L Tracking",
    },
    {
      title: "AI Expense & Fraud Control",
      desc: "Cross-references actual GPS distance covered with logged travel expense claims to flag anomalies automatically.",
      icon: Sparkles,
      metric: "Audit Automated",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Automated Field Journey Lifecycle",
  workflowDesc:
    "From weekly journey plan scheduling to GPS-guided navigation, geo-verified check-in, on-site reporting, and mileage reconciliation.",
  workflowSteps: [
    {
      step: "01",
      title: "Target & Territory Planning",
      desc: "AI structures weekly dealer visit calendars based on revenue quotas, account priority, and geography.",
    },
    {
      step: "02",
      title: "Guided Navigation",
      desc: "Agent follows recommended route corridors optimized for active traffic and multi-stop deliveries.",
    },
    {
      step: "03",
      title: "Geo-Fenced Check-In",
      desc: "Strict perimeter validation confirms physical agent arrival before visit forms unlock.",
    },
    {
      step: "04",
      title: "Visit Logging & Orders",
      desc: "Agent captures customer feedback, parts requirements, or competitor intel directly on mobile.",
    },
    {
      step: "05",
      title: "Mileage Audit & Sync",
      desc: "Actual distance audited against fuel reimbursement rules, and notes sync directly to SalesOrbit CRM.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Concrete field efficiency enhancements and travel cost savings delivered across distributed commercial operations.",
  benefits: [
    {
      title: "Faster Route Execution",
      metric: "+35% Coverage",
      desc: "Increased daily customer touchpoints through intelligent route optimization and reduced transit delay.",
    },
    {
      title: "Zero Expense Fraud",
      metric: "100% Audited",
      desc: "Elimination of padded mileage claims through continuous satellite distance verification.",
    },
    {
      title: "Real-Time Market Intel",
      metric: "Instant Sync",
      desc: "Immediate visibility into field stock levels, dealer sentiment, and competitive market pricing.",
    },
    {
      title: "Proactive Territory Governance",
      metric: "Quota Harmony",
      desc: "Guaranteed balanced coverage across remote and urban dealer networks.",
    },
  ],

  relatedProducts: [
    {
      name: "SalesOrbit CRM",
      badge: "Dealership Sales",
      desc: "Lead-to-deal pipeline tracking and quotation management for heavy machinery.",
      href: "/products/salesorbit",
    },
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
  ],
};

function PJPProductPage() {
  return <ProductDetailTemplate data={PJP_DATA} />;
}

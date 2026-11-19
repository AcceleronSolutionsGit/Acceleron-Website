import { createFileRoute } from "@tanstack/react-router";
import {
  Calendar,
  ClipboardList,
  BarChart3,
  Smartphone,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/workforce-management")({
  head: () => ({
    meta: [
      {
        title: "Workforce Management (WFM) | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Workforce Management (WFM) solutions to streamline labour scheduling, rotational shift planning, task allocation, and productivity tracking across industrial plants.",
      },
    ],
  }),
  component: WorkforceManagementProductPage,
});

const WORKFORCE_MANAGEMENT_DATA: ProductDetailData = {
  badge: "PEOPLE SOLUTIONS • WORKFORCE MANAGEMENT",
  title: "Workforce Management",
  subtitle:
    "Acceleron develops and delivers advanced digital Workforce Management (WFM) solutions designed to streamline labour scheduling, shift planning, task allocation and productivity tracking across heavy industrial operations and manufacturing plants. Our solutions minimize manual scheduling inefficiencies, helping organizations deploy the right personnel, with the required skills and certifications, at the right place and time.",
  categoryTitle: "People Solutions",
  categoryHref: "/products/people-solutions",
  productName: "Workforce Management",
  heroImage: "/products/featured-applications/Performace Based Incentive Management Software - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Optimizing Labour Deployment & Industrial Productivity",
  overviewDesc:
    "Acceleron's WFM solutions integrate seamlessly with Enterprise Resource Planning (ERP), Attendance Management, and Payroll systems to maintain unified workforce records and support accurate payroll processing. By automating rotational shift planning and skill matching, we eliminate frontline bottlenecks and reduce labor cost variances.",
  highlights: [
    {
      title: "ERP & Payroll Synced",
      desc: "Automated overtime & wage reconciliations",
      icon: CheckCircle2,
    },
    {
      title: "Skill Matrix Allocation",
      desc: "Certified operators matched to work orders",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "WFM At A Glance",
    title: "Transforming Plant Labour Operations",
    bullets: [
      "Eliminates scheduling friction across complex multi-shift rosters.",
      "Enforces statutory rest periods and maximum work hour regulations.",
      "Provides live supervisory dashboards on line pacing and idle hours.",
      "Integrates with SAP HCM, SuccessFactors, and biometric gates.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Scheduling Modules",
  capabilitiesDesc:
    "Engineered for multi-shift plant environments, field technician teams, and complex enterprise workforce structures.",
  capabilities: [
    {
      title: "Smart Shift Scheduling",
      desc: "Automated roster generation accommodating rotational shifts, skill matrices, overtime rules and statutory rest periods.",
      icon: Calendar,
      metric: "Automated Rosters",
    },
    {
      title: "Task & Activity Allocation",
      desc: "Real-time assignment of daily tasks linked to active work orders, shop-floor priority lines, and production targets.",
      icon: ClipboardList,
      metric: "Skill-Matched Dispatch",
    },
    {
      title: "Labour Utilization Analytics",
      desc: "Comprehensive reporting on productivity metrics, idle time, absenteeism, pacing, and labour cost variance.",
      icon: BarChart3,
      metric: "Live P&L Insights",
    },
    {
      title: "Mobile Field Access",
      desc: "Intuitive mobile interfaces enabling field technicians and supervisors to view schedules, log task completions and report updates instantly.",
      icon: Smartphone,
      metric: "Frontline Mobile",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Stage Workforce Scheduling & Execution",
  workflowDesc:
    "From automated rotational roster generation and certified skill verification to real-time dispatch and payroll reconciliation.",
  workflowSteps: [
    {
      step: "01",
      title: "Roster Generation",
      desc: "Intelligent scheduling engine generates rotational rosters factoring in statutory rest rules and shifts.",
    },
    {
      step: "02",
      title: "Skill & Safety Verification",
      desc: "Verifies operator certifications, medical clearances, and technical qualifications before allocation.",
    },
    {
      step: "03",
      title: "Real-Time Task Dispatch",
      desc: "Tasks and work orders routed to workers via supervisor shop-floor dashboards or frontline mobile apps.",
    },
    {
      step: "04",
      title: "Live Execution & Utilization",
      desc: "Tracks active work milestones, idle time, and shift pacing against manufacturing output benchmarks.",
    },
    {
      step: "05",
      title: "Payroll & ERP Sync",
      desc: "Pre-verified shift hours, overtime calculations, and productivity metrics push directly to payroll engines.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "High-impact operational outcomes delivering verified labor cost control and elevated plant throughput.",
  benefits: [
    {
      title: "Maximized Labour Productivity",
      metric: "+20% Output",
      desc: "Maximized labour productivity and optimized workforce deployment across plant shifts.",
    },
    {
      title: "Reduced Admin Overhead",
      metric: "-60% Admin Effort",
      desc: "Reduced administrative overhead associated with manual rostering, shift swaps, and overtime calculations.",
    },
    {
      title: "Statutory Labour Compliance",
      metric: "100% Compliant",
      desc: "Support for compliance with applicable labour laws and internal company policies governing working hours and rest intervals.",
    },
    {
      title: "Unified Workforce Records",
      metric: "Zero Discrepancies",
      desc: "Synchronized integration across ERP, Attendance Management, and Payroll systems.",
    },
  ],

  relatedProducts: [
    {
      name: "Attendance Management",
      badge: "Biometric & Time Tracking",
      desc: "Geo-fenced attendance, biometric turnstile gates, and leave workflows.",
      href: "/products/attendance-management",
    },
    {
      name: "Appraisal Management",
      badge: "Performance & KPI",
      desc: "Goal cascades, 360-degree performance appraisals, and merit increments.",
      href: "/products/appraisal-management",
    },
    {
      name: "SURAKSHA Platform",
      badge: "Workplace & EHS Safety",
      desc: "Zero-harm safety management, digital PTW, and incident reporting.",
      href: "/products/suraksha",
    },
  ],
};

function WorkforceManagementProductPage() {
  return <ProductDetailTemplate data={WORKFORCE_MANAGEMENT_DATA} />;
}

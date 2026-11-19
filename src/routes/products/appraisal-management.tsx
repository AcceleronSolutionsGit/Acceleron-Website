import { createFileRoute } from "@tanstack/react-router";
import {
  Target,
  MessageSquareCheck,
  Users2,
  SlidersHorizontal,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/appraisal-management")({
  head: () => ({
    meta: [
      {
        title:
          "Employee Appraisal Management System (EAMS) | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Employee Appraisal Management System (EAMS) for OKR/KPI cascading, 360-degree evaluations, continuous coaching check-ins, and merit-based career development.",
      },
    ],
  }),
  component: AppraisalManagementProductPage,
});

const APPRAISAL_MANAGEMENT_DATA: ProductDetailData = {
  badge: "PEOPLE SOLUTIONS • PERFORMANCE APPRAISAL",
  title: "Employee Appraisal Management System (EAMS)",
  subtitle:
    "The Employee Appraisal Management System (EAMS) is a comprehensive digital performance management platform designed to align individual employee goals with organizational strategic objectives. It enables continuous performance tracking, periodic evaluations, objective-setting through KPIs and OKRs, and merit-based career progression.",
  categoryTitle: "People Solutions",
  categoryHref: "/products/people-solutions",
  productName: "Appraisal Management",
  heroImage: "/products/featured-applications/Employee Appraisal Managemnt System - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Performance Governance & Merit-Based Growth",
  overviewDesc:
    "Acceleron's EAMS connects performance evaluation outcomes directly with individual training recommendations and structured career development roadmaps. By replacing archaic once-a-year appraisals with continuous milestone tracking and multi-rater evaluations, enterprises cultivate high accountability and retain top talent.",
  highlights: [
    {
      title: "Cascaded OKRs & KPIs",
      desc: "Organizational goals linked to individual output",
      icon: CheckCircle2,
    },
    {
      title: "360° Multi-Rater",
      desc: "Peer, manager & cross-functional feedback",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "EAMS At A Glance",
    title: "Transforming Performance Appraisal",
    bullets: [
      "Eliminates annual review stress with continuous coaching journals.",
      "Provides objective, data-backed 360-degree review matrices.",
      "Fair calibration dashboards to normalize ratings across departments.",
      "Automatically maps skill gaps to enterprise LMS learning roadmaps.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Evaluation Modules",
  capabilitiesDesc:
    "Modern, agile appraisal infrastructure built to motivate employees, standardize evaluation criteria, and reward high impact.",
  capabilities: [
    {
      title: "Goal Setting & KPI Alignment",
      desc: "Cascading organizational objectives down to departmental and individual Key Performance Indicators (KPIs) or Objectives and Key Results (OKRs).",
      icon: Target,
      metric: "Cascaded OKRs",
    },
    {
      title: "Continuous Feedback & Check-ins",
      desc: "Digital records of regular milestone discussions, coaching inputs, performance journals, and mid-year progress reviews.",
      icon: MessageSquareCheck,
      metric: "Continuous Coaching",
    },
    {
      title: "Multi-Rater (360°) Evaluations",
      desc: "Comprehensive appraisal workflows incorporating self-assessments, manager reviews, peer feedback and cross-departmental inputs.",
      icon: Users2,
      metric: "360-Degree Inputs",
    },
    {
      title: "Calibration & Promotion Analytics",
      desc: "Structured review processes and analytics dashboards supporting fair, consistent ratings and transparent compensation and promotion decisions.",
      icon: SlidersHorizontal,
      metric: "Unbiased Calibration",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Appraisal & Development Cycle",
  workflowDesc:
    "From corporate KPI cascading to ongoing feedback, multi-rater evaluations, calibration normalization, and career roadmaps.",
  workflowSteps: [
    {
      step: "01",
      title: "Objective & KPI Cascading",
      desc: "Strategic enterprise goals cascade down into quantifiable quarterly and annual team OKRs.",
    },
    {
      step: "02",
      title: "Continuous Check-Ins",
      desc: "Managers and employees log regular milestone discussions, coaching notes, and deliverable progress.",
    },
    {
      step: "03",
      title: "360° Multi-Rater Assessment",
      desc: "Self-appraisals combined with peer reviews, cross-functional stakeholder inputs, and direct manager grading.",
    },
    {
      step: "04",
      title: "Leadership Calibration",
      desc: "Analytics dashboards guide calibration committees to normalize bell curves and prevent evaluation bias.",
    },
    {
      step: "05",
      title: "Development & Career Growth",
      desc: "Final ratings trigger tailored LMS learning modules, merit increment adjustments, and succession plans.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Measurable organizational alignment and talent retention gains delivered across enterprise business units.",
  benefits: [
    {
      title: "Objective & Data-Driven",
      metric: "100% Merit-Based",
      desc: "More objective, transparent and data-driven performance appraisals eliminating subjective bias.",
    },
    {
      title: "Strategic Goal Alignment",
      metric: "Goal Harmony",
      desc: "Clear alignment between individual and workforce efforts and long-term strategic business goals.",
    },
    {
      title: "Motivation & Retention",
      metric: "High Retention",
      desc: "Improved employee motivation and retention through fair recognition and structured career growth.",
    },
    {
      title: "Structured Career Development",
      metric: "Targeted Upskilling",
      desc: "Connects performance evaluation outcomes with individual training recommendations and career roadmaps.",
    },
  ],

  relatedProducts: [
    {
      name: "Workforce Management",
      badge: "Deployment & Rostering",
      desc: "Automate shift planning, rotational scheduling, and labor productivity tracking.",
      href: "/products/workforce-management",
    },
    {
      name: "Attendance Management",
      badge: "Biometric & Time Tracking",
      desc: "Geo-fenced attendance, biometric turnstile gates, and leave workflows.",
      href: "/products/attendance-management",
    },
    {
      name: "Yogdaan CSR Management",
      badge: "CSR & Community Impact",
      desc: "Track corporate social responsibility initiatives, volunteer hours, and impact metrics.",
      href: "/products/yogdaan",
    },
  ],
};

function AppraisalManagementProductPage() {
  return <ProductDetailTemplate data={APPRAISAL_MANAGEMENT_DATA} />;
}

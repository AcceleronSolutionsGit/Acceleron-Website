import { createFileRoute } from "@tanstack/react-router";
import {
  Smile,
  Lightbulb,
  Award,
  CheckSquare,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/yogdaan")({
  head: () => ({
    meta: [
      {
        title:
          "YOGDAAN - Employee Engagement & Feedback Platform | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "YOGDAAN digital employee engagement and feedback platform for pulse surveys, suggestion innovation boxes, peer recognition rewards, and continuous feedback loops.",
      },
    ],
  }),
  component: YogdaanProductPage,
});

const YOGDAAN_DATA: ProductDetailData = {
  badge: "PEOPLE SOLUTIONS • EMPLOYEE ENGAGEMENT",
  title: "YOGDAAN",
  subtitle:
    "YOGDAAN is an interactive digital employee engagement and feedback platform designed to bridge communication gaps between leadership and employees. Through accessible channels for sharing feedback, conducting pulse surveys and exchanging ideas, the platform helps organizations foster an inclusive workplace culture and drive continuous improvement.",
  categoryTitle: "People Solutions",
  categoryHref: "/products/people-solutions",
  productName: "Yogdaan",
  heroImage: "/products/featured-applications/Yogdaan - Employee Feedback and survey - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Employee Engagement & Continuous Dialogue",
  overviewDesc:
    "YOGDAAN helps transform feedback from an annual HR exercise into an ongoing, organization-wide dialogue, supporting stronger employee morale, participation, and retention. Whether deployed across industrial assembly plants or corporate offices, it empowers frontline workers to voice ideas that improve productivity and safety.",
  highlights: [
    {
      title: "Grassroots Kaizen",
      desc: "Shop-floor ideas linked to action plans",
      icon: CheckCircle2,
    },
    {
      title: "Gamified Recognition",
      desc: "Digital badges & milestone celebrations",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "YOGDAAN At A Glance",
    title: "Transforming Workplace Culture",
    bullets: [
      "Anonymous & identified suggestion pipelines with SLA tracking.",
      "Quarterly and monthly pulse surveys assessing team wellness and morale.",
      "Peer-to-peer appreciation badges building mutual trust across shifts.",
      "Actionable executive dashboards highlighting department sentiment trends.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Engagement Modules",
  capabilitiesDesc:
    "Designed to build transparent communication, acknowledge frontline contributions, and convert employee feedback into measurable operational improvements.",
  capabilities: [
    {
      title: "Pulse Surveys & Feedback Portals",
      desc: "Regular, short digital surveys to capture employee sentiment, workplace satisfaction and well-being metrics.",
      icon: Smile,
      metric: "Live Sentiment Pulse",
    },
    {
      title: "Suggestion & Innovation Boxes",
      desc: "Structured channels for employees across shop floors and offices to share process improvement ideas and operational innovations.",
      icon: Lightbulb,
      metric: "Grassroots Kaizen",
    },
    {
      title: "Recognition & Reward Frameworks",
      desc: "Digital peer-to-peer and manager-led recognition through badges, milestone celebrations and appreciation notes.",
      icon: Award,
      metric: "Peer Appreciation",
    },
    {
      title: "Action Tracking & Resolution",
      desc: "Transparent feedback mechanisms that enable employee submissions to be reviewed, assigned and addressed by management.",
      icon: CheckSquare,
      metric: "Closed-Loop Action",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Continuous Improvement Feedback Loop",
  workflowDesc:
    "From grassroots idea submission to department review, live action tracking, and company-wide recognition.",
  workflowSteps: [
    {
      step: "01",
      title: "Idea & Feedback Submission",
      desc: "Employees submit improvement ideas, safety suggestions, or quick pulse survey responses.",
    },
    {
      step: "02",
      title: "Category & Sentiment Tagging",
      desc: "Input is categorized by plant section, topic, and sentiment severity for swift triage.",
    },
    {
      step: "03",
      title: "Departmental Review",
      desc: "Department heads review suggestions, assess feasibility, and assign implementation owners.",
    },
    {
      step: "04",
      title: "Transparent Action Tracking",
      desc: "Submitters receive real-time notifications on the status, testing, and rollout of their ideas.",
    },
    {
      step: "05",
      title: "Recognition & Milestone Awards",
      desc: "High-impact innovations rewarded with digital badges, company-wide spotlights, and reward points.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Proven retention and culture gains delivered across manufacturing plants and corporate enterprises.",
  benefits: [
    {
      title: "Stronger Organizational Loyalty",
      metric: "+35% Engagement",
      desc: "Improved employee morale, engagement and organizational loyalty across industrial sites.",
    },
    {
      title: "Grassroots Operational Insights",
      metric: "Grassroots Kaizen",
      desc: "Valuable grassroots insights into operational bottlenecks and opportunities to improve workplace practices.",
    },
    {
      title: "Pre-Empts Attrition Risk",
      metric: "Lower Churn",
      desc: "Measurable employee sentiment tracking over time to help identify potential attrition risks early.",
    },
    {
      title: "Continuous Workplace Dialogue",
      metric: "100% Transparent",
      desc: "Transforms feedback from an annual HR exercise into an ongoing, organization-wide dialogue.",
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
      name: "Appraisal Management",
      badge: "Performance & KPI",
      desc: "Goal cascades, 360-degree performance appraisals, and merit increments.",
      href: "/products/appraisal-management",
    },
    {
      name: "Attendance Management",
      badge: "Biometric & Time Tracking",
      desc: "Geo-fenced attendance, biometric turnstile gates, and leave workflows.",
      href: "/products/attendance-management",
    },
  ],
};

function YogdaanProductPage() {
  return <ProductDetailTemplate data={YOGDAAN_DATA} />;
}

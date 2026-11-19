import { createFileRoute } from "@tanstack/react-router";
import {
  Radio,
  Activity,
  ThermometerSnowflake,
  TrendingDown,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/tyre-health")({
  head: () => ({
    meta: [
      {
        title: "Tyre Health Management | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Tyre Health Management solutions combining wireless TPMS telematics, tread wear analytics, thermal alerts, and lifecycle Cost-Per-Hour (CPH) tracking.",
      },
    ],
  }),
  component: TyreHealthProductPage,
});

const TYRE_HEALTH_DATA: ProductDetailData = {
  badge: "INDUSTRIAL SOLUTIONS • FLEET TELEMATICS",
  title: "Tyre Health Management",
  subtitle:
    "Acceleron develops and implements Tyre Health Management solutions designed to optimize tyre performance, extend service life, and improve fleet safety. Combining sensor-based telematics, structured inspection schedules, and predictive analytics, our solutions help organizations manage tyre health across heavy off-highway machinery, mining trucks, and industrial transport fleets while controlling operating costs and preventing unexpected failures.",
  categoryTitle: "Industrial Solutions",
  categoryHref: "/products/industrial-solutions",
  productName: "Tyre Health",
  heroImage: "/products/featured-applications/Tyre Managemnt System  - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Predictive Tyre Telematics for Heavy Fleets & Haulage",
  overviewDesc:
    "Tyres represent one of the single largest recurring operational expenses for heavy machinery and mining haul trucks. Acceleron's Tyre Health Management platform combines wireless IoT telemetry, structured pit-stop inspection apps, and algorithmic wear modeling to maximize hours before scrap.",
  highlights: [
    {
      title: "Continuous TPMS",
      desc: "Wireless pressure & heat tracking",
      icon: CheckCircle2,
    },
    {
      title: "CPH Cost Modeling",
      desc: "Full lifecycle unit economics",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "Tyre Health At A Glance",
    title: "Maximizing Heavy Fleet Uptime",
    bullets: [
      "Eliminates sudden catastrophic blowouts on haul roads and sites.",
      "Enforces strict pressure compliance through automated deviation alerts.",
      "Detects alignment and suspension abnormalities early via wear patterns.",
      "Seamlessly integrates with WOMS and SAP PM for maintenance dispatch.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Telematics Modules",
  capabilitiesDesc:
    "Engineered for open-cast mines, heavy infrastructure projects, and logistics fleets operating in demanding environments.",
  capabilities: [
    {
      title: "TPMS (Tyre Pressure Monitoring Systems)",
      desc: "Real-time wireless monitoring of tyre pressure and internal operating temperatures across all wheel positions.",
      icon: Radio,
      metric: "Wireless Telematics",
    },
    {
      title: "Tread Depth & Wear Analytics",
      desc: "Digital profiling to track wear patterns, identify mechanical alignment issues, and forecast replacement schedules.",
      icon: Activity,
      metric: "Digital Profiling",
    },
    {
      title: "Pressure & Temperature Compliance",
      desc: "Automated alerts for under-inflation, over-inflation, and thermal overload conditions on active routes.",
      icon: ThermometerSnowflake,
      metric: "Real-Time Alerts",
    },
    {
      title: "Lifecycle Cost Tracking (CPH)",
      desc: "Comprehensive cost-per-hour (CPH) tracking for individual tyres across the entire fleet from commissioning to retread.",
      icon: TrendingDown,
      metric: "CPH Optimization",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "4-Stage Telematics & Lifecycle Loop",
  workflowDesc:
    "From continuous in-motion sensor ingestion to automated depot maintenance dispatches and retread optimization.",
  workflowSteps: [
    {
      step: "01",
      title: "Continuous Telematics",
      desc: "Wireless TPMS sensors stream pressure and temperature readings every few seconds to onboard gateways.",
    },
    {
      step: "02",
      title: "Automated Exception Alerts",
      desc: "Thermal spikes or pressure drops instantly trigger priority dashboard notifications and driver alerts.",
    },
    {
      step: "03",
      title: "Maintenance Intervention",
      desc: "System automatically dispatches scheduled service requests for pressure top-up, rotation, or alignment.",
    },
    {
      step: "04",
      title: "Retread & Replacement",
      desc: "Predictive tread-wear analytics forecast remaining lifespan, optimizing retread timing and parts ordering.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Direct operational cost reductions and safety enhancements delivered across heavy machinery operations.",
  benefits: [
    {
      title: "Extended Operating Life",
      metric: "+25% Longevity",
      desc: "Extended tyre operating life through optimal pressure and temperature management.",
    },
    {
      title: "Reduced Blowout Risk",
      metric: "Zero Blowouts",
      desc: "Reduced risk of unexpected tyre blowouts on active haul roads and factory floors.",
    },
    {
      title: "Lower Overall Expenditure",
      metric: "Lower CPH",
      desc: "Lower overall tyre expenditure through proactive monitoring and lifecycle management.",
    },
    {
      title: "Improved Fleet Safety",
      metric: "100% Reliable",
      desc: "Improved fleet safety and operational reliability across demanding industrial duty cycles.",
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
      name: "Suraksha Safety Platform",
      badge: "Workplace & EHS Safety",
      desc: "Digitized incident reporting, safety inspections, and ISO compliance.",
      href: "/products/suraksha",
    },
  ],
};

function TyreHealthProductPage() {
  return <ProductDetailTemplate data={TYRE_HEALTH_DATA} />;
}

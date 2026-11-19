import { createFileRoute } from "@tanstack/react-router";
import {
  Truck,
  Compass,
  Boxes,
  Workflow,
  Gauge,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/inplant-logistics")({
  head: () => ({
    meta: [
      {
        title: "Inplant Logistics Solutions | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Inplant Logistics solutions for material flow optimization, warehouse bin tracking, line-side JIT/JIS replenishment, and internal fleet tracking.",
      },
    ],
  }),
  component: InplantLogisticsProductPage,
});

const INPLANT_LOGISTICS_DATA: ProductDetailData = {
  badge: "INDUSTRIAL SOLUTIONS • INPLANT LOGISTICS",
  title: "Inplant Logistics",
  subtitle:
    "Acceleron develops and implements Inplant Logistics solutions designed to optimize internal material handling, warehouse storage, and shop-floor supply chains. Tailored for heavy manufacturing plants and large industrial facilities, our solutions ensure raw materials and components reach the right workstations at the right time, supporting uninterrupted production flow.",
  categoryTitle: "Industrial Solutions",
  categoryHref: "/products/industrial-solutions",
  productName: "Inplant Logistics",
  heroImage: "/products/featured-applications/Inplant Logistics Application  - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Synchronizing Shop-Floor Movement with Manufacturing Schedules",
  overviewDesc:
    "Acceleron's Inplant Logistics solutions integrate with Enterprise Resource Planning (ERP) and Manufacturing Execution Systems (MES), synchronizing production schedules with material movement across factory operations. Our algorithms optimize traffic corridors, eliminate idle transit time, and prevent costly line stoppages.",
  highlights: [
    {
      title: "ERP & MES Synced",
      desc: "Automated line-side pull requests",
      icon: CheckCircle2,
    },
    {
      title: "JIT & JIS Staging",
      desc: "Minimizes WIP & factory congestion",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "Inplant Logistics At A Glance",
    title: "Factory Material Orchestration",
    bullets: [
      "Eliminates line starvation with automated JIT buffer monitoring.",
      "Tracks material handling equipment, driver hours, and safety zones.",
      "Integrates RFID gates and mobile scanners for zero-error binning.",
      "Native synchronization with SAP WM/EWM and MES shop-floor engines.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Functional Features",
  capabilitiesDesc:
    "Engineered specifically for discrete manufacturing plants, assembly facilities, and industrial warehouses.",
  capabilities: [
    {
      title: "Material Flow Optimization",
      desc: "Intelligent route planning and congestion reduction for forklifts, automated guided vehicles (AGVs), and internal transport fleets.",
      icon: Compass,
      metric: "Congestion-Free",
    },
    {
      title: "Warehouse Management & Inventory Control",
      desc: "Real-time bin tracking, barcode/RFID scanning, and automated stock replenishment.",
      icon: Boxes,
      metric: "100% Bin Accuracy",
    },
    {
      title: "Line-Side Replenishment (JIT / JIS)",
      desc: "Just-in-Time (JIT) and Just-in-Sequence (JIS) material staging to prevent workstation shortages and reduce Work-in-Progress (WIP) inventory.",
      icon: Workflow,
      metric: "Zero Shortage",
    },
    {
      title: "Fleet & Equipment Tracking",
      desc: "Monitoring equipment utilization, fuel consumption, and operator safety metrics across in-plant material handling fleets.",
      icon: Gauge,
      metric: "Fleet Telematics",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Stage Shop-Floor Logistics Flow",
  workflowDesc:
    "From inbound component receiving to just-in-time production replenishment and live ERP inventory synchronizations.",
  workflowSteps: [
    {
      step: "01",
      title: "Inbound Receiving & Staging",
      desc: "Raw materials unloaded, scanned with barcode/RFID tags, and verified against ERP purchase orders.",
    },
    {
      step: "02",
      title: "Dynamic Slotting & Binning",
      desc: "Slotting algorithms assign items to optimal storage bins based on velocity and production proximity.",
    },
    {
      step: "03",
      title: "Production Call-Off (JIT/JIS)",
      desc: "Assembly line signals automatically trigger pull requests for components sequenced by job order.",
    },
    {
      step: "04",
      title: "Line-Side Dispatch",
      desc: "Forklifts, tuggers, and AGVs receive guided travel paths via in-plant navigation terminals.",
    },
    {
      step: "05",
      title: "Consumption & ERP Sync",
      desc: "Workstation consumption decrements stock in real-time, triggering automated supplier replenishments.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Concrete operational returns delivered across assembly lines, automotive manufacturing, and heavy industrial yards.",
  benefits: [
    {
      title: "Increased Throughput",
      metric: "Max Output",
      desc: "Increased manufacturing throughput and reduced factory floor bottlenecks.",
    },
    {
      title: "Lower Holding Costs",
      metric: "Reduced WIP",
      desc: "Lower inventory holding costs and reduced risks of material obsolescence or damage.",
    },
    {
      title: "Improved Workplace Safety",
      metric: "Zero Incident",
      desc: "Improved workplace safety through structured traffic management and material handling protocols.",
    },
    {
      title: "End-to-End Visibility",
      metric: "Unified Sync",
      desc: "Greater visibility and coordination across internal logistics and production workflows.",
    },
  ],

  relatedProducts: [
    {
      name: "Central Warehouse Management (CWMS)",
      badge: "Storage & Distribution",
      desc: "Enterprise multi-site warehouse and automated storage distribution platform.",
      href: "/products/cwms",
    },
    {
      name: "Work Order Management (WOMS)",
      badge: "Maintenance & Ticketing",
      desc: "End-to-end digital maintenance and field service tracking platform with SAP sync.",
      href: "/products/woms",
    },
    {
      name: "Quality Management System (QMS)",
      badge: "Quality & Compliance",
      desc: "Enterprise-grade quality compliance framework aligned with ISO 9001:2015 and CAPA workflows.",
      href: "/products/qms",
    },
  ],
};

function InplantLogisticsProductPage() {
  return <ProductDetailTemplate data={INPLANT_LOGISTICS_DATA} />;
}

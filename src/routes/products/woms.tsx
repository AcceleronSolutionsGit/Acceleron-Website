import { createFileRoute } from "@tanstack/react-router";
import {
  Wrench,
  CheckCircle2,
  ClipboardList,
  Users2,
  PackageCheck,
  Timer,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/woms")({
  head: () => ({
    meta: [
      {
        title: "Work Order Management System (WOMS) | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Work Order Management System (WOMS) to streamline maintenance operations, service scheduling, field technician dispatch, and spare parts requisition.",
      },
    ],
  }),
  component: WOMSProductPage,
});

const WOMS_DATA: ProductDetailData = {
  badge: "INDUSTRIAL SOLUTIONS • WORK ORDER MANAGEMENT",
  title: "Work Order Management System (WOMS)",
  subtitle:
    "Acceleron develops and implements digital Work Order Management Systems (WOMS) designed to streamline maintenance operations, service scheduling, and field technician dispatch. Our solutions replace legacy paperwork with unified digital workflows, ensuring every equipment service request, preventive maintenance task, and repair job is tracked from initiation to closure with complete transparency.",
  categoryTitle: "Industrial Solutions",
  categoryHref: "/products/industrial-solutions",
  productName: "WOMS",
  heroImage: "/products/featured-applications/Work Order Management System  - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Streamlining Field Service & Plant Maintenance",
  overviewDesc:
    "Acceleron WOMS eliminates maintenance paperwork bottlenecks by connecting service requesters, supervisors, field technicians, and inventory warehouses into a cohesive digital workflow. Our system guarantees end-to-end auditability and tight integration with core enterprise ERP platforms.",
  highlights: [
    {
      title: "Zero Paper Leakage",
      desc: "Digital job cards & automated triage",
      icon: CheckCircle2,
    },
    {
      title: "SAP & ERP Synced",
      desc: "Real-time parts consumption & billing",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "WOMS At A Glance",
    title: "Transforming Equipment Maintenance",
    bullets: [
      "Converts unstructured maintenance requests into trackable work orders.",
      "Matches technician skills and proximity to reduce travel and wait time.",
      "Ensures required spare parts are pre-allocated before dispatch.",
      "Guarantees SLA adherence with proactive escalation triggers.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Modules",
  capabilitiesTitle: "Core Functionalities & Architecture",
  capabilitiesDesc:
    "Engineered to support heavy equipment operations, factory plants, and distributed field service teams.",
  capabilities: [
    {
      title: "Automated Ticketing & Creation",
      desc: "Automated logging of service requests through web portals, mobile applications, and IoT-enabled telematics triggers.",
      icon: ClipboardList,
      metric: "Instant Dispatch",
    },
    {
      title: "Resource & Technician Allocation",
      desc: "Intelligent scheduling tools that match technician skill sets, certifications, and geographic proximity to active service requests.",
      icon: Users2,
      metric: "Skill-Matched",
    },
    {
      title: "Parts & Inventory Integration",
      desc: "Real-time spare parts visibility, automated requisitioning, and integrated equipment service history tracking.",
      icon: PackageCheck,
      metric: "Real-Time Stock",
    },
    {
      title: "SLA & Performance Tracking",
      desc: "Built-in monitoring of response and resolution times to support adherence to Service Level Agreements (SLAs).",
      icon: Timer,
      metric: "SLA Guaranteed",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Phase Operational Workflow",
  workflowDesc:
    "From the initial incident report to final technician sign-off and ERP financial reconciliation.",
  workflowSteps: [
    {
      step: "01",
      title: "Request Initiation",
      desc: "Automated logging of service requests through web portals, mobile apps, and IoT telematics.",
    },
    {
      step: "02",
      title: "Triage & Prioritization",
      desc: "System evaluates priority levels, SLA mandates, and equipment history to triage tickets.",
    },
    {
      step: "03",
      title: "Technician Dispatch",
      desc: "Intelligent routing matches technician certifications, skill sets, and geographic proximity.",
    },
    {
      step: "04",
      title: "Field Execution & Parts",
      desc: "Technicians execute digital job cards with real-time spare parts consumption and checklist validation.",
    },
    {
      step: "05",
      title: "Quality Sign-off & Invoicing",
      desc: "Digital customer sign-off automatically triggers ERP synchronizations and service billing closure.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Concrete operational returns for asset-heavy enterprises, fleet managers, and plant operations.",
  benefits: [
    {
      title: "Reduced MTTR & Downtime",
      metric: "Faster MTTR",
      desc: "Reduced mean time to repair (MTTR) and equipment downtime through streamlined maintenance workflows.",
    },
    {
      title: "Complete Digital Audit Trails",
      metric: "100% Traceable",
      desc: "Complete digital audit trails covering maintenance activities, service histories, and technician notes.",
    },
    {
      title: "Data-Driven Reliability",
      metric: "Predictable Ops",
      desc: "Data-driven insights into equipment reliability, recurring maintenance issues, and service bottlenecks.",
    },
    {
      title: "Service Coordination",
      metric: "Optimal Fleet",
      desc: "Improved service coordination, resource utilization, and maintenance visibility across operations.",
    },
  ],

  relatedProducts: [
    {
      name: "Quality Management System (QMS)",
      badge: "Quality & Compliance",
      desc: "Enterprise-grade quality compliance framework aligned with ISO 9001:2015 and CAPA workflows.",
      href: "/products/qms",
    },
    {
      name: "Inplant Logistics",
      badge: "Material & Fleet Flow",
      desc: "Intelligent material flow and line-side replenishment for manufacturing plants.",
      href: "/products/inplant-logistics",
    },
    {
      name: "Tyre Health Management",
      badge: "Fleet Telematics",
      desc: "Sensor-based TPMS and tread wear predictive analytics for heavy equipment.",
      href: "/products/tyre-health",
    },
  ],
};

function WOMSProductPage() {
  return <ProductDetailTemplate data={WOMS_DATA} />;
}

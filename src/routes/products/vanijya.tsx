import { createFileRoute } from "@tanstack/react-router";
import {
  Receipt,
  CreditCard,
  FileCheck,
  BarChart4,
  Smartphone,
  ShoppingBag,
  Tag,
  Headphones,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/vanijya")({
  head: () => ({
    meta: [
      {
        title:
          "Vanijya - Commercial Transaction, Billing & Retail Ecosystem | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Vanijya is an enterprise-grade commercial transaction and billing platform designed to streamline the order-to-cash lifecycle, e-commerce parts sales, digital invoicing, and retail customer engagement.",
      },
    ],
  }),
  component: VanijyaProductPage,
});

const VANIJYA_DATA: ProductDetailData = {
  badge: "CX SOLUTIONS • COMMERCIAL BILLING",
  title: "Vanijya – Commercial Transaction, Billing & Retail Ecosystem",
  subtitle:
    "Vanijya is an enterprise-grade commercial transaction and billing platform designed to streamline the order-to-cash lifecycle, invoice generation, financial reconciliation and customer engagement. Built to support both industrial B2B environments and retail customers, the platform enables faster, more accurate and transparent commercial transactions.",
  categoryTitle: "CX Solutions",
  categoryHref: "/products/cx-solutions",
  productName: "Vanijya",
  heroImage: "/products/featured-applications/Vanijya Heavy Machinery Marketplace- Ecommerce - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Streamlining Order-to-Cash & Retail Commerce",
  overviewDesc:
    "Vanijya integrates with core ERP platforms, banking gateways, inventory management systems, and customer loyalty frameworks such as Samriddhi, helping maintain unified financial and customer records. It bridges large-scale corporate contract invoicing with effortless digital retail checkout for spare parts buyers.",
  highlights: [
    {
      title: "ERP & Bank Gateway Synced",
      desc: "Automated receipts & reconciliations",
      icon: CheckCircle2,
    },
    {
      title: "Statutory E-Invoicing",
      desc: "Instant GST and e-way bill generation",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "Vanijya At A Glance",
    title: "Unified Commercial Billing",
    bullets: [
      "Speeds up billing cycles from completed work orders to invoicing.",
      "Self-service genuine parts catalog with real-time stock availability.",
      "Instant digital payment gateways and electronic receipts.",
      "Synchronizes purchase point rewards directly with Samriddhi.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "B2B Commercial Architecture",
  capabilitiesTitle: "Commercial Billing & Order-to-Cash Modules",
  capabilitiesDesc:
    "End-to-end financial transaction infrastructure engineered to eliminate billing bottlenecks and accelerate revenue recognition.",
  capabilities: [
    {
      title: "Automated Invoicing & Billing",
      desc: "Flexible invoice generation based on completed service orders, retail parts sales, maintenance contracts and milestone achievements.",
      icon: Receipt,
      metric: "Instant Invoicing",
    },
    {
      title: "Order-to-Cash Tracking",
      desc: "End-to-end monitoring of commercial orders, from initial quotation and credit checks to final payment reconciliation.",
      icon: CreditCard,
      metric: "Unified O2C",
    },
    {
      title: "Tax & Regulatory Compliance",
      desc: "Configurable capabilities supporting regional tax frameworks, e-invoicing requirements and statutory financial reporting.",
      icon: FileCheck,
      metric: "E-Invoicing Ready",
    },
    {
      title: "Financial Dashboard & Analytics",
      desc: "Real-time visibility into outstanding receivables, revenue streams, aging debt, and cash flow performance.",
      icon: BarChart4,
      metric: "Live Receivables",
    },
  ],

  secondaryCapabilities: {
    badge: "B2C & Retail Extensions",
    title: "Retail Customer Engagement & Digital Marketplace",
    desc: "Seamless consumer and contractor parts e-commerce modules connecting equipment owners with genuine aftermarket supplies.",
    items: [
      {
        title: "Digital Self-Service Portals",
        desc: "User-friendly mobile and web interfaces enabling customers to browse genuine parts, check real-time pricing, place orders securely and track deliveries.",
        icon: Smartphone,
        metric: "24/7 Self-Service",
      },
      {
        title: "Simplified E-Commerce & Checkout",
        desc: "Secure checkout options with integrated digital payment gateways, instant e-invoice generation and digital receipt archives for individual equipment owners.",
        icon: ShoppingBag,
        metric: "Instant Checkout",
      },
      {
        title: "Personalized Offers & History",
        desc: "Tailored promotions, service reminders and maintenance package recommendations based on individual customer asset profiles and purchase history.",
        icon: Tag,
        metric: "Asset-Tailored",
      },
      {
        title: "Dedicated Retail Support Channels",
        desc: "Digital helpdesks and feedback mechanisms providing assistance with parts inquiries, warranty support, and delivery updates.",
        icon: Headphones,
        metric: "Rapid Helpdesk",
      },
    ],
  },

  workflowBadge: "Operational Process",
  workflowTitle: "5-Stage Order-to-Cash & Fulfillment Lifecycle",
  workflowDesc:
    "From initial quote and cart checkout to automated corporate credit checks, statutory tax e-invoicing, warehouse dispatch, and bank reconciliation.",
  workflowSteps: [
    {
      step: "01",
      title: "Quotation & Order Placement",
      desc: "B2B enterprise purchase orders or retail online cart checkouts with real-time inventory and pricing checks.",
    },
    {
      step: "02",
      title: "Credit Check & Payment Gateway",
      desc: "Automated corporate credit limit validation or consumer instant payment via integrated banking gateways.",
    },
    {
      step: "03",
      title: "Automated E-Invoicing",
      desc: "System generates statutory compliant tax invoices and e-way bills with direct government portal integration.",
    },
    {
      step: "04",
      title: "Fulfillment & Dispatch",
      desc: "Warehouse management receives pick-pack instructions, and customers receive real-time courier tracking links.",
    },
    {
      step: "05",
      title: "Reconciliation & Loyalty Sync",
      desc: "Bank settlement reconciles automatically into ERP ledgers, while loyalty points credit instantly into Samriddhi.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Accelerated cash flow velocity, automated tax compliance, and broadened aftermarket revenue reach.",
  benefits: [
    {
      title: "Faster Order-to-Cash",
      metric: "Instant O2C",
      desc: "Faster order-to-cash cycles, accelerated revenue recognition, and improved cash flow visibility.",
    },
    {
      title: "Broadened Market Reach",
      metric: "Omnichannel",
      desc: "Broadened market reach and improved convenience for individual equipment owners and small contractors.",
    },
    {
      title: "Improved Compliance",
      metric: "100% Compliant",
      desc: "Reduced billing discrepancies and improved compliance with tax and financial reporting requirements.",
    },
    {
      title: "Enhanced Experience",
      metric: "Frictionless",
      desc: "Enhanced customer experience through digital transparency and direct access to genuine parts catalogues.",
    },
  ],

  relatedProducts: [
    {
      name: "Samriddhi Customer Loyalty",
      badge: "Customer CX & Loyalty",
      desc: "Reward points accrual and redemption integrated directly with checkout billing.",
      href: "/products/samriddhi",
    },
    {
      name: "iFMS Field Management",
      badge: "Service Dispatch",
      desc: "Intelligent field service dispatch, mobile job cards, and equipment telemetry.",
      href: "/products/ifms",
    },
    {
      name: "Warranty Management System",
      badge: "Claims & Governance",
      desc: "Automated warranty validation, claim processing, and OEM reimbursement tracking.",
      href: "/products/warranty-management",
    },
  ],
};

function VanijyaProductPage() {
  return <ProductDetailTemplate data={VANIJYA_DATA} />;
}

import { createFileRoute } from "@tanstack/react-router";
import {
  Crown,
  Coins,
  Percent,
  BarChart3,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/samriddhi")({
  head: () => ({
    meta: [
      {
        title:
          "Samriddhi - Customer Loyalty Management Platform | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Samriddhi is a dedicated digital customer loyalty and engagement platform designed to encourage repeat business, reward brand advocacy, and strengthen long-term customer relationships.",
      },
    ],
  }),
  component: SamriddhiProductPage,
});

const SAMRIDDHI_DATA: ProductDetailData = {
  badge: "CX SOLUTIONS • CUSTOMER LOYALTY",
  title: "Samriddhi – Customer Loyalty Management Platform",
  subtitle:
    "Samriddhi is a dedicated digital customer loyalty and engagement platform designed to encourage repeat business, reward brand advocacy and strengthen long-term customer relationships. By tracking customer interactions, equipment usage and purchase patterns, the platform enables targeted rewards and personalized engagement campaigns.",
  categoryTitle: "CX Solutions",
  categoryHref: "/products/cx-solutions",
  productName: "Samriddhi",
  heroImage: "/products/featured-applications/Samriddhi - Customer Loyalty Mangement Software - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Transforming Transactional Clients into Enduring Brand Advocates",
  overviewDesc:
    "Samriddhi helps transform transactional customer relationships into lasting partnerships by recognizing customer engagement and rewarding loyalty. Designed specifically for asset-heavy capital goods, machinery dealerships, and aftermarket parts networks, it turns routine maintenance into repeat engagement.",
  highlights: [
    {
      title: "Vanijya & ERP Synced",
      desc: "Automated point accrual on paid invoices",
      icon: CheckCircle2,
    },
    {
      title: "Multi-Tier VIP Perks",
      desc: "Silver, Gold, Platinum priority benefits",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "Samriddhi At A Glance",
    title: "Rewarding Industrial Partnerships",
    bullets: [
      "Converts aftermarket parts sales into recurring customer loyalty.",
      "Digital loyalty passbook accessible on web and mobile portals.",
      "Automated birthday, anniversary, and machinery milestone rewards.",
      "Seamless integration with Vanijya retail cart checkout.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Loyalty Modules",
  capabilitiesDesc:
    "Structured incentive mechanisms that motivate repeat orders, protect aftermarket revenue, and foster long-term customer allegiance.",
  capabilities: [
    {
      title: "Tiered Reward Structures",
      desc: "Customizable loyalty tiers (Silver, Gold, Platinum) offering progressive benefits, discounts, expedited shipping, and priority field services.",
      icon: Crown,
      metric: "Multi-Tier VIP",
    },
    {
      title: "Points & Redemption Engine",
      desc: "Automated points accumulation based on genuine parts purchases, service contracts, and equipment utilization milestones.",
      icon: Coins,
      metric: "Automated Accrual",
    },
    {
      title: "Personalized Promotions",
      desc: "Targeted campaigns featuring special rebates on maintenance packages, genuine spare parts, and complementary industrial solutions.",
      icon: Percent,
      metric: "Asset-Targeted",
    },
    {
      title: "Loyalty Analytics Dashboard",
      desc: "Comprehensive insights into customer lifetime value (LTV), redemption velocity, retention rates, and churn indicators.",
      icon: BarChart3,
      metric: "LTV Intelligence",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Customer Loyalty Lifecycle",
  workflowDesc:
    "From initial fleet enrollment to automatic points accrual, VIP tier elevation, and instant invoice redemption.",
  workflowSteps: [
    {
      step: "01",
      title: "Customer Enrollment",
      desc: "Customer and equipment fleet profiles enrolled and linked to machinery serial numbers in the platform.",
    },
    {
      step: "02",
      title: "Automated Point Accrual",
      desc: "Invoices settled in Vanijya or ERP automatically calculate and credit reward points to the loyalty wallet.",
    },
    {
      step: "03",
      title: "Tier Progression",
      desc: "Milestone spend automatically elevates clients from Silver to Gold and Platinum status with exclusive benefits.",
    },
    {
      step: "04",
      title: "Targeted Campaign Delivery",
      desc: "Smart triggers dispatch personalized maintenance kit discounts and seasonal parts rebates based on telematics.",
    },
    {
      step: "05",
      title: "Instant Voucher Redemption",
      desc: "Points redeemed at checkout for parts orders, technician travel discounts, or maintenance contract subsidies.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Measurable customer retention and aftermarket revenue growth delivered across equipment dealerships and parts distributors.",
  benefits: [
    {
      title: "Improved Customer Retention",
      metric: "+30% Repeat Sales",
      desc: "Improved customer retention and repeat purchase opportunities across genuine parts and annual maintenance agreements.",
    },
    {
      title: "Stronger Brand Advocacy",
      metric: "Max Lifetime Value",
      desc: "Stronger brand advocacy and long-term customer lifetime value across demanding industrial equipment sectors.",
    },
    {
      title: "Data-Driven Purchase Insights",
      metric: "Behavior Analytics",
      desc: "Data-driven insights into customer preferences, replacement cycles, and equipment maintenance behaviour.",
    },
    {
      title: "Frictionless Reward Redemption",
      metric: "Instant Checkout",
      desc: "Seamless integration with Vanijya e-commerce and ERP POS for instant point redemption on active invoices.",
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
      name: "SalesOrbit CRM",
      badge: "Dealership Sales",
      desc: "Lead-to-deal pipeline tracking and quotation management for heavy machinery.",
      href: "/products/salesorbit",
    },
  ],
};

function SamriddhiProductPage() {
  return <ProductDetailTemplate data={SAMRIDDHI_DATA} />;
}

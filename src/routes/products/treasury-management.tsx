import { createFileRoute } from "@tanstack/react-router";
import {
  Wallet,
  RefreshCw,
  TrendingUp,
  ShieldAlert,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/treasury-management")({
  head: () => ({
    meta: [
      {
        title: "Treasury Management System (TMS) | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Treasury Management System (TMS) for multi-bank cash visibility, automated bank reconciliation, predictive cash flow forecasting, and risk exposure governance.",
      },
    ],
  }),
  component: TreasuryManagementProductPage,
});

const TREASURY_MANAGEMENT_DATA: ProductDetailData = {
  badge: "OFFICE DIGITIZATION • TREASURY MANAGEMENT",
  title: "Treasury Management System (TMS)",
  subtitle:
    "The Treasury Management System (TMS) provides comprehensive visibility and control over enterprise liquidity, cash positions, bank reconciliations and financial risk. Designed to support complex organizational needs, the platform equips finance teams to manage working capital more effectively, forecast cash flows and make informed financial decisions.",
  categoryTitle: "Office Digitization",
  categoryHref: "/products/office-digitization",
  productName: "Treasury Management",
  heroImage: "/products/featured-applications/Treasury Management Portal - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Liquidity & Cash Flow Governance Architecture",
  overviewDesc:
    "Acceleron's TMS integrates with ERP financial modules, banking networks, and billing systems to maintain synchronized financial records and improve visibility across treasury operations. By consolidating complex multi-entity bank accounts, CFOs gain instant transparency over global liquidity.",
  highlights: [
    {
      title: "Multi-Bank Connectivity",
      desc: "Host-to-Host & SWIFT statement feeds",
      icon: CheckCircle2,
    },
    {
      title: "Predictive Liquidity",
      desc: "AI-driven 30/60/90-day cash forecasting",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "TMS At A Glance",
    title: "Transforming Corporate Treasury",
    bullets: [
      "Real-time aggregation across dozens of banks and currencies.",
      "Automated reconciliation eliminates manual spreadsheet matching.",
      "Forecasts future liquidity needs based on pending AP/AR ledgers.",
      "Monitors FX exposure, interest rate shifts, and counterparty limits.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Treasury Modules",
  capabilitiesDesc:
    "Engineered for corporate conglomerates, multi-subsidiary enterprises, and international treasury departments.",
  capabilities: [
    {
      title: "Cash Visibility & Positioning",
      desc: "Real-time aggregation of multi-bank balances, daily cash positions and liquidity metrics across global and domestic accounts.",
      icon: Wallet,
      metric: "Multi-Bank Aggregation",
    },
    {
      title: "Automated Bank Reconciliation",
      desc: "Streamlined matching of ledger entries with bank statements to identify discrepancies and reconcile transactions efficiently.",
      icon: RefreshCw,
      metric: "99% Auto-Match",
    },
    {
      title: "Cash Flow Forecasting",
      desc: "Predictive analytics to model short- and long-term liquidity requirements based on historical data and pending receivables and payables.",
      icon: TrendingUp,
      metric: "Predictive Liquidity",
    },
    {
      title: "Risk & Exposure Management",
      desc: "Monitoring of currency (FX), interest rate and counterparty risks to support the management of organizational financial exposure.",
      icon: ShieldAlert,
      metric: "Hedging Governance",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Automated Treasury & Reconciliation Loop",
  workflowDesc:
    "From electronic statement ingestion to consolidated cash positioning, algorithmic reconciliation, predictive forecasting, and risk hedging.",
  workflowSteps: [
    {
      step: "01",
      title: "Multi-Bank Data Ingestion",
      desc: "Automatic electronic statement feeds (MT940, CAMT.053, Host-to-Host) ingested across all banking partners.",
    },
    {
      step: "02",
      title: "Global Cash Positioning",
      desc: "Platform aggregates operating accounts, cash pools, and overdraft limits into an executive liquidity dashboard.",
    },
    {
      step: "03",
      title: "Algorithmic Reconciliation",
      desc: "Rules engines auto-match statement lines against open AP/AR ledger items, flagging unmatched variances.",
    },
    {
      step: "04",
      title: "Predictive Cash Forecasting",
      desc: "AI models future 30/60/90-day cash requirements based on sales receivables, supplier schedules, and debt obligations.",
    },
    {
      step: "05",
      title: "Risk Hedging & Liquidity Actions",
      desc: "Treasury officers execute sweeps, intercompany lending, short-term investments, or FX hedges with high confidence.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Enhanced working capital yield, minimized idle cash balances, and fortified financial governance.",
  benefits: [
    {
      title: "Working Capital Optimization",
      metric: "Optimal Yield",
      desc: "Supports working capital optimization and more effective management of surplus cash across enterprise entities.",
    },
    {
      title: "Exposure Monitoring",
      metric: "Hedging Control",
      desc: "Improves visibility into financial exposure through timely monitoring and predictive forecasting.",
    },
    {
      title: "Automated Reconciliation",
      metric: "Zero Spreadsheets",
      desc: "Streamlines treasury operations while eliminating manual, error-prone spreadsheet reconciliations.",
    },
    {
      title: "Synchronized ERP Finance",
      metric: "Real-Time Ledger",
      desc: "Native connectivity syncing multi-bank statement lines with SAP, Oracle, and enterprise general ledgers.",
    },
  ],

  relatedProducts: [
    {
      name: "Approval Management System",
      badge: "Workflow Approvals",
      desc: "Automate financial sign-offs, payment authorizations, and delegation-of-authority matrices.",
      href: "/products/approval-management",
    },
    {
      name: "Supplier Collaboration Portal",
      badge: "Vendor Management",
      desc: "Digitize vendor onboarding, invoice submissions, and payment settlement tracking.",
      href: "/products/supplier-portal",
    },
    {
      name: "Vanijya Billing & Invoicing",
      badge: "Commercial O2C",
      desc: "Commercial transaction and automated billing platform integrated with core ERP.",
      href: "/products/vanijya",
    },
  ],
};

function TreasuryManagementProductPage() {
  return <ProductDetailTemplate data={TREASURY_MANAGEMENT_DATA} />;
}

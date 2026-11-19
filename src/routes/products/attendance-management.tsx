import { createFileRoute } from "@tanstack/react-router";
import {
  Fingerprint,
  Clock,
  CalendarDays,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  ProductDetailTemplate,
  type ProductDetailData,
} from "../../components/products/ProductDetailTemplate";

export const Route = createFileRoute("/products/attendance-management")({
  head: () => ({
    meta: [
      {
        title: "Attendance Management System (AMS) | Acceleron Solutions",
      },
      {
        name: "description",
        content:
          "Enterprise Attendance Management System (AMS) for multi-modal biometric time-tracking, shift rules automation, geofenced mobile punching, and payroll synchronization.",
      },
    ],
  }),
  component: AttendanceManagementProductPage,
});

const ATTENDANCE_MANAGEMENT_DATA: ProductDetailData = {
  badge: "PEOPLE SOLUTIONS • ATTENDANCE MANAGEMENT",
  title: "Attendance Management System",
  subtitle:
    "The Attendance Management Systems (AMS) helps automate time-tracking and workforce presence management across industrial and corporate environments. By integrating biometric devices, RFID turnstiles and geo-fenced mobile applications, our solutions enable accurate recording of working hours while helping eliminate proxy attendance and manual register errors.",
  categoryTitle: "People Solutions",
  categoryHref: "/products/people-solutions",
  productName: "Attendance Management",
  heroImage: "/products/People Solutions - Acceleron Solutions.png",

  overviewBadge: "Operational Framework",
  overviewTitle: "Automated Time-Tracking & Payroll Synchronization",
  overviewDesc:
    "Our AMS solutions integrate with payroll and ERP systems, transferring verified attendance and worked-hour data to support accurate and timely salary processing. Designed for both plant shop-floors and distributed field operations, the system guarantees accurate muster records free from proxy punches and spreadsheet manipulation.",
  highlights: [
    {
      title: "Multi-Device Integration",
      desc: "Facial recognition, RFID & mobile GPS",
      icon: CheckCircle2,
    },
    {
      title: "ERP & Payroll Feed",
      desc: "Seamless push to SAP, Zoho & HRMS",
      icon: ShieldCheck,
    },
  ],

  atAGlance: {
    badge: "AMS At A Glance",
    title: "Enterprise Presence Control",
    bullets: [
      "Eliminates manual timekeeping errors and buddy-punching leaks.",
      "Handles complex multi-shift rotations, grace times, and night premiums.",
      "Real-time mobile geofencing for remote service engineers and sales reps.",
      "Exports pre-audited worked-hour files directly to payroll processing.",
    ],
    ctaText: "Request Technical Consultation",
    ctaHref: "/contact",
  },

  capabilitiesBadge: "Capabilities & Features",
  capabilitiesTitle: "Core Capabilities & Biometric Features",
  capabilitiesDesc:
    "Enterprise-grade timekeeping infrastructure that scales effortlessly from single facilities to pan-national multi-site operations.",
  capabilities: [
    {
      title: "Multi-Modal Capturing",
      desc: "Integration with biometric fingerprint scanners, facial recognition terminals, RFID proximity cards and mobile geo-location punch-ins.",
      icon: Fingerprint,
      metric: "Biometrics & Geo-Punch",
    },
    {
      title: "Shift & Overtime Rules Engine",
      desc: "Flexible configuration of complex shift timings, grace periods, half-day rules and automated overtime calculations.",
      icon: Clock,
      metric: "Multi-Shift Rules",
    },
    {
      title: "Leave Management Integration",
      desc: "Real-time synchronization with leave applications, compensatory offs and holiday calendars.",
      icon: CalendarDays,
      metric: "Unified Leave Sync",
    },
    {
      title: "Real-Time Dashboard & Alerts",
      desc: "Live monitoring of late arrivals, early departures, absenteeism and missed punch-ins for supervisors.",
      icon: AlertTriangle,
      metric: "Live Exception Feed",
    },
  ],

  workflowBadge: "Operational Process",
  workflowTitle: "5-Step Automated Presence-to-Pay Workflow",
  workflowDesc:
    "From hardware biometric recording to rules validation, supervisor regularizations, and payroll export.",
  workflowSteps: [
    {
      step: "01",
      title: "Multi-Modal Clock-In",
      desc: "Employees punch in via facial recognition terminals, RFID turnstiles, or geofenced mobile app.",
    },
    {
      step: "02",
      title: "Shift Rule Validation",
      desc: "Engine verifies punch timestamps against roster shifts, grace intervals, and department calendars.",
    },
    {
      step: "03",
      title: "Exception Detection",
      desc: "Late entries, missed punches, or unplanned absences generate real-time alerts for shift leads.",
    },
    {
      step: "04",
      title: "Leave & Comp-Off Sync",
      desc: "Automated reconciliation with HR leave approvals, official on-duty travel, and regularizations.",
    },
    {
      step: "05",
      title: "Automated Payroll Export",
      desc: "Pre-audited total worked hours, overtime, and shift allowances push cleanly into payroll systems.",
    },
  ],

  benefitsBadge: "Delivered Value",
  benefitsTitle: "Measurable Business Benefits",
  benefitsDesc:
    "Measurable payroll accuracy and punctuality improvements proven across corporate headquarters and remote operating bases.",
  benefits: [
    {
      title: "Zero Proxy Attendance",
      metric: "Zero Proxy",
      desc: "Reduced manual timekeeping discrepancies and proxy attendance through verified multi-modal biometrics.",
    },
    {
      title: "Streamlined Payroll Processing",
      metric: "Instant Pay Sync",
      desc: "Streamlined payroll processing through pre-validated working hours and overtime data.",
    },
    {
      title: "Punctuality & Trend Visibility",
      metric: "Real-Time Roster",
      desc: "Comprehensive visibility into workforce punctuality and attendance trends across plant locations.",
    },
    {
      title: "Dynamic Shift Governance",
      metric: "100% Automated",
      desc: "Automated handling of rotating shift patterns, night allowances, and statutory working hour caps.",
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
      name: "SURAKSHA Platform",
      badge: "Workplace & EHS Safety",
      desc: "Zero-harm safety management, digital PTW, and incident reporting.",
      href: "/products/suraksha",
    },
  ],
};

function AttendanceManagementProductPage() {
  return <ProductDetailTemplate data={ATTENDANCE_MANAGEMENT_DATA} />;
}

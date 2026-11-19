import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Monitor,
  Activity,
  Headphones,
  KeyRound,
  ShieldCheck,
  Server,
  Workflow,
  CheckCircle2,
  Mail,
  Phone,
  AlertOctagon,
  Layers,
  RefreshCw,
  FileCheck2,
} from "lucide-react";
import { Reveal } from "../../components/ui/Animations";
import { PageHero } from "../../components/ui/PageHero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/services/manageengine")({
  head: () => ({
    meta: [
      { title: "ManageEngine Enterprise Solutions & Unified ITOM | Acceleron Solutions" },
      {
        name: "description",
        content:
          "Enterprise ManageEngine implementation, customization, and 24/7 managed support. Unified endpoint management (Endpoint Central), network monitoring (OpManager), and ITIL-ready service desks (ServiceDesk Plus).",
      },
    ],
  }),
  component: ManageEnginePage,
});

const MANAGEENGINE_METRICS = [
  {
    value: "360°",
    label: "Endpoint & Asset Visibility",
    desc: "Complete visibility and automated patch control across distributed laptops, workstations, and mobile devices.",
    icon: Monitor,
  },
  {
    value: "99.9%",
    label: "Network & Server Availability",
    desc: "Proactive fault detection and threshold alerting across switches, routers, firewalls, and virtualization clusters.",
    icon: Activity,
  },
  {
    value: "-40%",
    label: "Mean Time to Resolve (MTTR)",
    desc: "Accelerated ticket resolution through automated routing, multi-tier escalation, and ITIL v4 best practices.",
    icon: Workflow,
  },
  {
    value: "100%",
    label: "Automated Patch Compliance",
    desc: "Continuous zero-touch vulnerability remediation across Windows, macOS, Linux, and 850+ third-party apps.",
    icon: FileCheck2,
  },
];

const ITOM_CHALLENGES = [
  {
    title: "Fragmented Endpoint Estate & Patch Blindspots",
    text: "Hybrid workforces running disparate OS builds without centralized patch compliance leave enterprise networks vulnerable to critical CVE exploits.",
    icon: AlertOctagon,
  },
  {
    title: "Reactive Network Troubleshooting & Dark Telemetry",
    text: "Unmonitored switches, routers, and virtual machines cause recurring downtime, bandwidth saturation, and prolonged mean-time-to-repair.",
    icon: Activity,
  },
  {
    title: "Inconsistent ITIL Service Desk Governance & SLA Drift",
    text: "Disorganized email-based support workflows result in lost tickets, lack of accountability, and zero structured insights into chronic IT issues.",
    icon: Headphones,
  },
  {
    title: "Active Directory Sprawl & Privilege Creep",
    text: "Manual employee onboarding/offboarding, orphaned accounts, and unmonitored group memberships create severe insider threat risks and audit penalties.",
    icon: KeyRound,
  },
  {
    title: "Multi-Tool Silos & Inflated Software TCO",
    text: "Operating overlapping single-purpose monitoring tools from multiple vendors inflates license costs and exhausts internal IT bandwidth.",
    icon: RefreshCw,
  },
];

const CORE_PRODUCTS = [
  {
    title: "Endpoint Central & MDM",
    badge: "UEM & VULNERABILITY REMEDIATION",
    desc: "Centralized endpoint management, automated OS deployment, software distribution, remote troubleshooting, and enterprise mobile device management.",
    icon: Monitor,
    href: "/services/manageengine/manageengine-endpoint-control",
    secondaryHref: "/services/manageengine/manageengine-mdm-plus",
    secondaryLabel: "Explore MDM Plus",
    features: [
      "Automated patch management for Windows, macOS, Linux & 850+ third-party apps",
      "Mobile Device Management (MDM) with remote wipe, geofencing & containerization",
      "Silent software deployment, IT asset discovery & software license compliance",
      "Integrated remote desktop control with automated session video recording",
    ],
    deliverable: "Automated endpoint compliance, zero-touch patching, and centralized asset control.",
  },
  {
    title: "OpManager (Network & Server Monitoring)",
    badge: "NETWORK INFRASTRUCTURE OBSERVABILITY",
    desc: "Real-time network performance monitoring, switch port tracking, router latency telemetry, and virtual infrastructure health observability.",
    icon: Activity,
    href: "/services/manageengine/manageengine-op-manager",
    features: [
      "Network switch, router, firewall & wireless AP performance monitoring",
      "Proactive threshold alerts, automated SMS/email alerts & multi-level alarms",
      "Custom network topology mapping, 3D rack views & SLA uptime reports",
      "SNMP/WMI hardware health telemetry for multi-vendor server fleets",
    ],
    deliverable: "Real-time NOC single-pane-of-glass dashboard and proactive fault alerting.",
  },
  {
    title: "ServiceDesk Plus (ITIL ITSM)",
    badge: "ITSM, ITAM & CHANGE GOVERNANCE",
    desc: "ITIL-ready service desk suite unifying incident, problem, and change management with automated CMDB and asset lifecycle tracking.",
    icon: Headphones,
    href: "/services/manageengine/manageengine-itsm",
    features: [
      "Automated ticket dispatch, multi-tier SLA escalation & self-service catalog",
      "IT Asset Management (ITAM) with hardware scanning & license contract tracking",
      "Change Advisory Board (CAB) approval workflows and automated rollout tracking",
      "Knowledge base management with contextual self-resolution suggestions",
    ],
    deliverable: "Standardized ITIL service delivery, reduced MTTR, and audited asset CMDB.",
  },
  {
    title: "ADManager Plus & Security",
    badge: "IDENTITY GOVERNANCE & ACCESS AUDITING",
    desc: "Automated Active Directory lifecycle management, bulk user provisioning, NTFS permission auditing, and SOX/ISO compliance reporting.",
    icon: KeyRound,
    href: "/contact#form",
    features: [
      "Automated bulk Active Directory user onboarding, modification & offboarding",
      "Granular role-based access control (RBAC) and non-invasive delegation",
      "Real-time logon failure auditing and sensitive file access telemetry",
      "Pre-configured regulatory compliance reports for ISO 27001, SOC 2 & DPDP",
    ],
    deliverable: "Ironclad Active Directory governance, automated offboarding, and audit readiness.",
  },
];

const IMPLEMENTATION_STEPS = [
  {
    step: "01",
    phase: "Discovery & ITIL Process Alignment",
    desc: "Audit existing network topology, endpoint hardware baselines, and current helpdesk ticketing workflows.",
    deliverable: "ITOM Topology Map & SLA Blueprint",
  },
  {
    step: "02",
    phase: "Architecture Setup & Threshold Tuning",
    desc: "Configure central ManageEngine consoles, define alert thresholds, and establish automated patch repositories.",
    deliverable: "Hardened Console & Policy Framework",
  },
  {
    step: "03",
    phase: "Silent Agent Rollout & Integration",
    desc: "Distribute endpoint agents via GPO, configure AD synchronization, and integrate with enterprise mail and ERP systems.",
    deliverable: "100% Agent Coverage & AD Integration",
  },
  {
    step: "04",
    phase: "24/7 Managed NOC/SOC & Governance",
    desc: "Continuous proactive monitoring, scheduled vulnerability patching, monthly SLA reporting, and incident triage.",
    deliverable: "24/7 NOC Telemetry & SLA Audit Reports",
  },
];

const FAQS = [
  {
    q: "Can ManageEngine solutions be integrated with our existing Active Directory and SAP environment?",
    a: "Yes. Acceleron configures seamless Active Directory, SAP, and single sign-on (SSO) integrations. User accounts, asset attributes, and departmental cost centers synchronize automatically across systems for unified identity and ITAM governance.",
  },
  {
    q: "Does Acceleron provide ongoing managed support for ManageEngine tools?",
    a: "Yes. We offer round-the-clock (24/7) managed IT service desk administration, routine patch cycle approvals, proactive network monitoring, and system upgrades backed by enterprise SLAs.",
  },
  {
    q: "How does Endpoint Central assist with regulatory compliance (ISO 27001, DPDP)?",
    a: "Endpoint Central automates vulnerability scanning, missing OS and third-party patch distribution, USB port lockdown, and software license audits. It generates immutable audit-ready logs demonstrating regulatory compliance and risk mitigation.",
  },
  {
    q: "Can we migrate our existing ticket and asset history from legacy helpdesks to ServiceDesk Plus?",
    a: "Yes. Our team executes automated data transformation and historical migration for ticket categories, requester profiles, CMDB assets, and knowledge base articles from legacy systems like Jira, Zendesk, or spreadsheets.",
  },
];

function ManageEnginePage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* ═══════════════════ FIXED CURTAIN HERO BANNER ═══════════════════ */}
      <PageHero
        badge="ENTERPRISE ITOM & ENDPOINT CONTROL"
        title="ManageEngine Solutions for Enterprise IT Operations & Security"
        subtitle="Acceleron delivers certified ManageEngine implementation, customization, and 24/7 managed support. Protect endpoints, automate ITIL service desks, and monitor multi-site infrastructure with enterprise precision."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "ManageEngine" },
        ]}
        image="/ManageEngine/ManageEngine - Acceleron Solutions.png"
        ctaText="Schedule ITOM Consultation"
        ctaHref="/contact#form"
        secondaryCtaText="Explore IT Infrastructure"
        secondaryCtaHref="/services/it-infrastructure"
      />

      {/* ═══════════════════ CONTINUOUS CURTAIN SHEET ═══════════════════ */}
      <div className="relative z-10 bg-background w-full">
        {/* ═══════════════════ SECTION 1: KEY METRICS ═══════════════════ */}
        <section className="relative bg-background py-10 sm:py-14 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-border/60 gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-1">
                  ManageEngine Practice Highlights
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Proactive Operations &amp; Zero-Trust Governance
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                Prevent downtime, ensure continuous device compliance, and deliver consumer-grade support for modern distributed workforces.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {MANAGEENGINE_METRICS.map((metric, idx) => (
                <Reveal key={metric.label} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/80 bg-card p-5 sm:p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="h-8 w-8 rounded-md bg-muted text-foreground flex items-center justify-center">
                          <metric.icon className="h-4 w-4" />
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase">
                          Impact
                        </span>
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-1">
                        {metric.value}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-foreground mb-1.5 leading-snug">
                        {metric.label}
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {metric.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 2: CRITICAL ITOM CHALLENGES ═══════════════════ */}
        <section className="relative py-12 sm:py-16 bg-muted/20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Enterprise IT Friction Points
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Taming IT Complexity Across Distributed Environments
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Managing endpoints, network performance, and user access across multiple branches creates operational vulnerabilities. ManageEngine consolidates these controls into a unified suite.
                </p>
              </Reveal>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {ITOM_CHALLENGES.map((challenge, idx) => (
                <Reveal key={challenge.title} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/80 bg-card p-5 sm:p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="h-7 w-7 rounded-md bg-muted text-brand-red flex items-center justify-center">
                          <challenge.icon className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-[10px] font-mono font-semibold text-muted-foreground uppercase">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-2 leading-snug">
                        {challenge.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {challenge.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 3: MANAGEENGINE CORE SUITE ═══════════════════ */}
        <section id="suite" className="relative py-12 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 pb-4 border-b border-border/60 gap-4">
              <div>
                <Reveal>
                  <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-1">
                    ManageEngine Solutions Portfolio
                  </div>
                </Reveal>
                <Reveal delay={0.05}>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                    Core Product Suite &amp; Specialized Capabilities
                  </h2>
                </Reveal>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                Certified deployment, customization, and continuous support across endpoint management, network observability, and IT service desks.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {CORE_PRODUCTS.map((prod, idx) => (
                <Reveal key={prod.title} delay={idx * 0.05} className="h-full">
                  <div className="rounded-xl border border-border/80 bg-card p-6 sm:p-7 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs group">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-md bg-muted text-foreground flex items-center justify-center group-hover:text-brand-red transition-colors">
                            <prod.icon className="h-4 w-4" />
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-brand-red font-semibold">
                            {prod.badge}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-semibold text-muted-foreground/60">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 group-hover:text-brand-red transition-colors">
                        {prod.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                        {prod.desc}
                      </p>

                      <div className="space-y-2 pt-4 border-t border-border/60 mb-5">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                          Execution Scope
                        </div>
                        {prod.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs text-foreground/90">
                            <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-[11px] text-muted-foreground font-mono hidden sm:block">
                        Deliverable: {prod.deliverable.split(",")[0]}
                      </div>
                      <div className="flex items-center gap-3 ml-auto">
                        {prod.secondaryHref && (
                          <Link
                            to={prod.secondaryHref}
                            className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {prod.secondaryLabel}
                          </Link>
                        )}
                        <Link
                          to={prod.href as any}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark transition-colors"
                        >
                          <span>Explore Solution</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 4: IMPLEMENTATION FRAMEWORK ═══════════════════ */}
        <section className="relative py-12 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Deployment Methodology
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Structured Implementation Methodology
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Structured 4-phase rollout ensuring zero network disruption, automated policy enforcement, and seamless technician adoption.
                </p>
              </Reveal>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {IMPLEMENTATION_STEPS.map((step, idx) => (
                <Reveal key={step.step} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/80 bg-card p-5 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs">
                    <div>
                      <div className="text-xs font-mono font-semibold text-brand-red mb-2">
                        Phase {step.step}
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-2 leading-snug">
                        {step.phase}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                        {step.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border/60">
                      <div className="text-[10px] font-mono text-muted-foreground uppercase">
                        Deliverable
                      </div>
                      <div className="text-xs font-medium text-foreground mt-0.5">
                        {step.deliverable}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 5: FREQUENTLY ASKED QUESTIONS ═══════════════════ */}
        <section className="relative py-14 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-14">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Advisory &amp; FAQ
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                  Frequently Asked Questions
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Key considerations regarding ManageEngine deployment, directory integration, and ongoing managed support.
                </p>
              </Reveal>
            </div>

            <Reveal>
              <Accordion type="single" collapsible className="w-full space-y-3">
                {FAQS.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="rounded-lg border border-border/70 bg-card px-5 data-[state=open]:border-slate-400 dark:data-[state=open]:border-slate-600 transition-colors shadow-2xs"
                  >
                    <AccordionTrigger className="text-sm sm:text-base font-semibold text-foreground hover:no-underline py-4 text-left">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-4 pt-1 border-t border-border/50">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* ═══════════════════ SECTION 6: EXECUTIVE CONSULTATION PANEL ═══════════════════ */}
        <section className="relative py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal>
              <div className="rounded-xl border border-border bg-card p-8 sm:p-12 text-center shadow-xs">
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-3">
                  Initiate Engagement
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-3">
                  Schedule a ManageEngine Architecture &amp; Licensing Session
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
                  Engage directly with our certified ManageEngine specialists to evaluate your endpoint estate, audit licensing tiers, and design automated ITIL service desk workflows.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to="/contact"
                    hash="form"
                    className="inline-flex items-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors"
                  >
                    <span>Schedule Architecture Session</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="mailto:enquiry@acceleronsolutions.io"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-background hover:bg-muted px-5 py-2.5 text-xs sm:text-sm font-semibold text-foreground transition-colors"
                  >
                    <Mail className="h-4 w-4 text-brand-red" />
                    <span>enquiry@acceleronsolutions.io</span>
                  </a>
                </div>

                <div className="pt-6 mt-6 border-t border-border/70 flex flex-wrap items-center justify-center gap-6 text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  <span>Gainwell Lineage</span>
                  <span>•</span>
                  <span>ManageEngine Specialist Partner</span>
                  <span>•</span>
                  <span>Direct Dial: +91 33 3534 6222</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </main>
  );
}

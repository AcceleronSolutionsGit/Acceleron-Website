import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  MonitorSmartphone,
  Server,
  Cloud,
  Activity,
  CheckCircle2,
  Mail,
  Phone,
  Layers,
  AlertOctagon,
  Gauge,
  RefreshCw,
  FileCheck2,
  Check,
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
import { getAssetUrl } from "../../lib/assets";

export const Route = createFileRoute("/services/it-infrastructure")({
  head: () => ({
    meta: [
      { title: "Enterprise IT Infrastructure & Zero-Trust Security | Acceleron Solutions" },
      {
        name: "description",
        content:
          "Mission-critical hybrid cloud infrastructure, next-generation network security (SD-WAN & NGFW), enterprise IT audits, and 24/7 managed NOC/SOC operations engineered for 99.99% uptime.",
      },
    ],
  }),
  component: ITInfrastructurePage,
});

const IT_INFRA_METRICS = [
  {
    value: "99.99%",
    label: "High-Availability Uptime SLA",
    desc: "Engineered for uninterrupted operations across hybrid cloud and multi-site factory environments.",
    icon: Activity,
  },
  {
    value: "Zero Trust",
    label: "Boundary Defense Architecture",
    desc: "Micro-segmentation, Layer-7 NGFW, and ZTNA enforcing strict identity and network verification.",
    icon: ShieldCheck,
  },
  {
    value: "24/7/365",
    label: "Managed NOC / SOC Telemetry",
    desc: "Continuous proactive telemetry, automated threat containment, and rapid incident triage.",
    icon: Gauge,
  },
  {
    value: "100%",
    label: "Statutory & Audit Readiness",
    desc: "End-to-end compliance roadmaps for ISO 27001, SOC 2, ITGC governance, and Indian DPDP.",
    icon: FileCheck2,
  },
];

const CLIENT_CHALLENGES = [
  {
    title: "Perimeter Exposure & Sophisticated Attack Vectors",
    text: "Legacy VPN appliances and unpatched edge firewalls leave corporate datacenters vulnerable to ransomware, zero-day exploits, and lateral movement.",
    icon: AlertOctagon,
  },
  {
    title: "Hybrid Cloud Latency & Telemetry Blindspots",
    text: "Operating disconnected on-premise servers alongside AWS, Azure, or GCP creates throughput bottlenecks, bandwidth spikes, and fragmented observability.",
    icon: Layers,
  },
  {
    title: "Stringent Regulatory Audits & Compliance Mandates",
    text: "Navigating strict standards including ISO 27001, IT General Controls (ITGC), and the Indian DPDP Act demands rigorous VAPT and verified remediation trails.",
    icon: ShieldAlert,
  },
  {
    title: "Unmanaged Remote Endpoints & Distributed Shadow IT",
    text: "Hybrid workforces and unmonitored laptops introduce severe vulnerabilities, missing OS patches, and unapproved application installations.",
    icon: MonitorSmartphone,
  },
  {
    title: "Multi-Vendor Hardware Churn & Escalating AMC TCO",
    text: "Juggling fragmented OEM warranties, unexpected component failures, and reactive firefighting drastically inflates infrastructure maintenance overhead.",
    icon: RefreshCw,
  },
];

const PRACTICE_PILLARS = [
  {
    title: "Network Security Implementation",
    slug: "network-security-implementation",
    href: "/services/it-infrastructure/network-security-implementation",
    badge: "ZERO-TRUST & SD-WAN DEFENSE",
    icon: ShieldCheck,
    desc: "High-performance software-defined networking (SD-WAN), encrypted plant-to-office VPN fabrics, and next-generation firewall security engineered for resilient connectivity.",
    features: [
      "Software-defined networking (SD-WAN) & hybrid cloud connectivity",
      "Encrypted plant-to-office & multi-branch site-to-site VPN tunnels",
      "Zero-Trust Network Access (ZTNA) & granular micro-segmentation",
      "Next-Gen Firewall (NGFW) deployment (Fortinet, Check Point, Sophos)",
    ],
    deliverable: "Hardened perimeter, zero-trust microsegmentation, and low-latency SD-WAN mesh.",
  },
  {
    title: "Enterprise IT Security Audits & VAPT",
    slug: "security-audits",
    href: "/services/it-infrastructure/security-audits",
    badge: "VAPT & REGULATORY AUDIT",
    icon: ShieldAlert,
    desc: "Comprehensive vulnerability assessments, ethical penetration testing, IT general controls (ITGC) audits, and statutory compliance gap analysis.",
    features: [
      "Vulnerability Assessment & Penetration Testing (VAPT) across web, API & network",
      "Enterprise IT system audits & ITGC governance reviews",
      "Statutory compliance roadmaps (ISO 27001, SOC 2, Indian DPDP Act)",
      "Actionable CVSS remediation matrix and technical hardening advisory",
    ],
    deliverable: "Executive risk scorecard, technical CVSS remediation guide, and compliance attestation.",
  },
  {
    title: "ManageEngine Operations & ITSM",
    slug: "manageengine",
    href: "/services/manageengine",
    badge: "ITOM, ITSM & ENDPOINT CONTROL",
    icon: MonitorSmartphone,
    desc: "Centralized endpoint patch management, proactive network switch and server monitoring, and ITIL-aligned service desk automation powered by ManageEngine.",
    features: [
      "Endpoint Central automated OS & third-party vulnerability patching",
      "OpManager real-time network switch, router, and server telemetry",
      "ServiceDesk Plus ITIL incident, problem, and change management",
      "Active Directory automated lifecycle provisioning and access governance",
    ],
    deliverable: "Unified single-pane-of-glass IT operations and automated device compliance.",
  },
  {
    title: "Hybrid Cloud & Server Modernization",
    slug: "it-infrastructure-services",
    href: "/services/it-infrastructure/it-infrastructure-services",
    badge: "MULTI-CLOUD & DR RESILIENCE",
    icon: Server,
    desc: "High-availability private and public cloud hosting, server virtualization, automated disaster recovery (DR/BCP), and 24/7 SLA-driven infrastructure AMC.",
    features: [
      "Multi-cloud architecture & migration across AWS, Microsoft Azure, and GCP",
      "High-availability server virtualization (VMware, Hyper-V, Proxmox)",
      "Automated Disaster Recovery (DR) with strict RPO and RTO compliance",
      "24/7 Managed NOC & SOC operations with guaranteed SLA response times",
    ],
    deliverable: "High-availability cloud environment, automated failover, and optimized infrastructure TCO.",
  },
];

const PARTNER_ECOSYSTEM = [
  {
    category: "Cloud & Hybrid Infrastructure",
    icon: Cloud,
    partners: ["AWS", "Microsoft Azure", "Google Cloud Platform", "Zimbra"],
  },
  {
    category: "Cybersecurity & Zero-Trust",
    icon: ShieldCheck,
    partners: ["Fortinet", "Zscaler", "Check Point", "CrowdStrike", "Sophos"],
  },
  {
    category: "Unified Operations & ITSM",
    icon: Server,
    partners: ["ManageEngine", "Cisco", "Matrix", "Honeywell"],
  },
];

const DELIVERY_FRAMEWORK = [
  {
    step: "01",
    phase: "Assessment & Topology Discovery",
    desc: "Evaluate existing on-premise infrastructure, cloud tenancy, ingress/egress perimeters, and identify critical vulnerability gaps.",
    deliverable: "Infrastructure Topology Map & Risk Matrix",
  },
  {
    step: "02",
    phase: "Architecture & Zero-Trust Hardening",
    desc: "Engineer resilient SD-WAN fabrics, zero-trust micro-segmentation boundaries, and ITIL-aligned operations frameworks.",
    deliverable: "High-Availability Architecture Blueprint",
  },
  {
    step: "03",
    phase: "Zero-Downtime Deployment & Migration",
    desc: "Execute phased cutovers, next-generation firewall configurations, and endpoint management agent rollouts with zero business disruption.",
    deliverable: "Validated Cutover & Hardened Perimeter",
  },
  {
    step: "04",
    phase: "24/7 Managed NOC/SOC & SLA Governance",
    desc: "Continuous telemetry monitoring, automated patch deployment, hardware lifecycle AMC, and guaranteed incident response SLAs.",
    deliverable: "24/7 Monitoring Dashboard & Monthly SLA Reports",
  },
];

const CLIENT_SHOWCASE = [
  { name: "Caterpillar", logo: "/clientele/uniform/caterpillar.png" },
  { name: "Exide", isText: true },
  { name: "MP Birla Group", logo: "/clientele/uniform/mp-birla.png" },
  { name: "PCBL", logo: "/clientele/uniform/pcbl.png" },
  { name: "Resurgent Mining Solutions", logo: "/clientele/uniform/resurgent-mining.png" },
  { name: "mJunction", logo: "/clientele/uniform/mjunction.png" },
  { name: "Shyam Steel", logo: "/clientele/uniform/shyam-steel.png" },
  { name: "Skipper Pipes", logo: "/clientele/uniform/skipper-pipes.png" },
  { name: "Viacom18", logo: "/clientele/uniform/viacom-18.png" },
];

const FAQS = [
  {
    q: "What SLA uptime guarantees does Acceleron commit to for managed IT infrastructure?",
    a: "Acceleron delivers SLA-backed operational guarantees up to 99.99% for mission-critical enterprise environments. Our managed NOC and SOC teams operate 24/7/365, backed by predefined Mean Time to Detect (MTTD) and Mean Time to Remediate (MTTR) thresholds to prevent unplanned downtime.",
  },
  {
    q: "How does Acceleron prevent disruption during network and cloud migrations?",
    a: "We utilize a phased parallel-run and micro-cutover methodology. Network fabrics and firewalls are staged in mirrored testing environments, routing policies are validated before traffic rerouting, and failover pathways are kept active throughout deployment to ensure seamless cutovers.",
  },
  {
    q: "Can Acceleron manage heterogeneous multi-vendor firewall and networking setups?",
    a: "Yes. Our certified architects support leading enterprise networking and security vendors including Fortinet, Check Point, Sophos, Cisco, and Zscaler, unifying policy administration, log correlation, and patch cycles under a single governance model.",
  },
  {
    q: "How do your security audits assist with ISO 27001 and DPDP compliance?",
    a: "Our audit practice conducts comprehensive VAPT and IT General Controls (ITGC) assessments mapped directly to ISO 27001 clauses and Indian DPDP data protection obligations, delivering executive risk scorecards, evidence trails, and prioritized technical remediation guidance.",
  },
  {
    q: "What is the operational distinction between your NOC and SOC offerings?",
    a: "Our Network Operations Center (NOC) focuses on network availability, bandwidth telemetry, server health, switch performance, and hardware lifecycle management. Our Security Operations Center (SOC) focuses on threat hunting, SIEM log correlation, endpoint detection (EDR/XDR), and rapid containment of security incidents.",
  },
];

function ITInfrastructurePage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* ═══════════════════ FIXED CURTAIN HERO BANNER ═══════════════════ */}
      <PageHero
        badge="MISSION-CRITICAL SYSTEMS & CYBERSECURITY"
        title="Enterprise IT Infrastructure & Zero-Trust Security"
        subtitle="Acceleron delivers high-availability hybrid cloud foundations, next-generation network perimeters, and continuous 24/7 observability engineered for resilience, compliance, and zero operational downtime."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "IT Infrastructure" },
        ]}
        image="/IT & Custom Solutions/IT & Custom Solutions - Acceleron Solutions.png"
        ctaText="Schedule Infrastructure Assessment"
        ctaHref="/contact#form"
        secondaryCtaText="Explore ManageEngine Ops"
        secondaryCtaHref="/services/manageengine"
      />

      {/* ═══════════════════ CONTINUOUS CURTAIN SHEET ═══════════════════ */}
      <div className="relative z-10 bg-background w-full">
        {/* ═══════════════════ SECTION 1: KEY METRICS ═══════════════════ */}
        <section className="relative bg-background py-10 sm:py-14 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-border/60 gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-1">
                  Infrastructure Track Record
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Key Metrics Driving Enterprise Impact
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                Positioned to deliver end-to-end digital resilience, certified zero-trust security, and mission-critical 24/7 reliability.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {IT_INFRA_METRICS.map((metric, idx) => (
                <Reveal key={metric.label} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/80 bg-card p-5 sm:p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="h-8 w-8 rounded-md bg-muted text-foreground flex items-center justify-center">
                          <metric.icon className="h-4 w-4" />
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase">
                          Tier-1 SLA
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

        {/* ═══════════════════ SECTION 2: STRATEGIC CLIENT CHALLENGES ═══════════════════ */}
        <section className="relative py-12 sm:py-16 bg-muted/20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Critical Enterprise Challenges
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Navigating Infrastructure Vulnerability &amp; Operational Risk
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Modern enterprises face expanding attack surfaces, cloud latency, and compliance mandates. Our infrastructure practice mitigates risk through zero-trust discipline and proactive monitoring.
                </p>
              </Reveal>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {CLIENT_CHALLENGES.map((challenge, idx) => (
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

        {/* ═══════════════════ SECTION 3: CORE PRACTICE PILLARS & SOLUTIONS ═══════════════════ */}
        <section id="offerings" className="relative py-12 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 pb-4 border-b border-border/60 gap-4">
              <div>
                <Reveal>
                  <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-1">
                    Specialized Infrastructure Disciplines
                  </div>
                </Reveal>
                <Reveal delay={0.05}>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                    Core Practice Capabilities &amp; Solutions
                  </h2>
                </Reveal>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                End-to-end infrastructure lifecycle capabilities covering network defense, vulnerability audits, ITOM, and 24/7 NOC operations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {PRACTICE_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.slug} delay={idx * 0.05} className="h-full">
                  <div className="rounded-xl border border-border/80 bg-card p-6 sm:p-7 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs group">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-md bg-muted text-foreground flex items-center justify-center group-hover:text-brand-red transition-colors">
                            <pillar.icon className="h-4 w-4" />
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-brand-red font-semibold">
                            {pillar.badge}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-semibold text-muted-foreground/60">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 group-hover:text-brand-red transition-colors">
                        {pillar.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                        {pillar.desc}
                      </p>

                      <div className="space-y-2 pt-4 border-t border-border/60 mb-5">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                          Execution Scope
                        </div>
                        {pillar.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs text-foreground/90">
                            <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                      <div className="text-[11px] text-muted-foreground font-mono hidden sm:block">
                        Deliverable: {pillar.deliverable.split(",")[0]}
                      </div>
                      <Link
                        to={pillar.href as any}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark transition-colors ml-auto"
                      >
                        <span>Explore Solution</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 4: TECHNOLOGY PARTNER ECOSYSTEM ═══════════════════ */}
        <section className="relative py-12 sm:py-16 bg-muted/20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Alliances &amp; Technology Stack
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Enterprise Technology Partner Ecosystem
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Acceleron partners with global leaders in cloud infrastructure, cybersecurity, and IT operations to deliver certified enterprise solutions.
                </p>
              </Reveal>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {PARTNER_ECOSYSTEM.map((cat, idx) => (
                <Reveal key={cat.category} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/80 bg-card p-5 sm:p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs">
                    <div>
                      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-border/60">
                        <div className="h-7 w-7 rounded-md bg-muted text-foreground flex items-center justify-center">
                          <cat.icon className="h-3.5 w-3.5" />
                        </div>
                        <h3 className="text-sm sm:text-base font-semibold text-foreground">
                          {cat.category}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {cat.partners.map((partner) => (
                          <div
                            key={partner}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-muted/50 border border-border/60 text-xs font-medium text-foreground"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                            {partner}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 5: DELIVERY METHODOLOGY ═══════════════════ */}
        <section className="relative py-12 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Lifecycle Execution
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Phased Infrastructure Delivery Framework
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Our structured 4-stage lifecycle ensures zero unplanned downtime, hardened perimeter security, and continuous SLA governance.
                </p>
              </Reveal>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {DELIVERY_FRAMEWORK.map((step, idx) => (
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

        {/* ═══════════════════ SECTION 6: CLIENT SHOWCASE ═══════════════════ */}
        <section className="relative py-12 sm:py-16 bg-muted/20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Proven Enterprise Impact
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                  Securing Operations for Industry Leaders
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Trusted by heavy manufacturing giants, logistics networks, and mission-critical enterprise environments.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
              {CLIENT_SHOWCASE.map((client, idx) => (
                <Reveal key={client.name} delay={idx * 0.03}>
                  <div className="group flex items-center justify-center p-4 rounded-lg border border-border/70 bg-card hover:border-slate-400 dark:hover:border-slate-600 transition-colors h-24 sm:h-28 text-center shadow-2xs">
                    {client.logo ? (
                      <img
                        src={getAssetUrl(client.logo)}
                        alt={client.name}
                        loading="lazy"
                        decoding="async"
                        className="max-h-12 max-w-[80%] object-contain filter transition-transform group-hover:scale-105"
                      />
                    ) : (
                      <div className="text-sm font-bold tracking-wider text-foreground group-hover:text-brand-red transition-colors">
                        {client.name}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════ SECTION 7: FREQUENTLY ASKED QUESTIONS ═══════════════════ */}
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
                  Key considerations regarding enterprise network defense, audit compliance, and managed support.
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

        {/* ═══════════════════ SECTION 8: EXECUTIVE CONSULTATION PANEL ═══════════════════ */}
        <section className="relative py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal>
              <div className="rounded-xl border border-border bg-card p-8 sm:p-12 text-center shadow-xs">
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-3">
                  Initiate Engagement
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight mb-3">
                  Schedule an Enterprise Infrastructure Assessment
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
                  Engage directly with our senior infrastructure architects and cybersecurity specialists to review your network perimeter, evaluate zero-trust readiness, or design 24/7 managed NOC operations.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to="/contact"
                    hash="form"
                    className="inline-flex items-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors"
                  >
                    <span>Schedule Assessment</span>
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
                  <span>ISO 27001 Aligned</span>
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

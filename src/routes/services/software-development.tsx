import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Sparkles,
  Cpu,
  CheckCircle2,
  Layers,
  Database,
  Smartphone,
  TrendingDown,
  AlertOctagon,
  Mail,
  Phone,
  Workflow,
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

export const Route = createFileRoute("/services/software-development")({
  head: () => ({
    meta: [
      { title: "Bespoke Enterprise Software & Applied AI Engineering | Acceleron Solutions" },
      {
        name: "description",
        content:
          "Acceleron architects scalable custom web platforms, domain-specific AI copilots, and cloud-native microservices engineered to streamline complex industrial workflows and deliver quantifiable business ROI.",
      },
    ],
  }),
  component: CustomSoftwareDevelopmentPage,
});

const SOFTWARE_METRICS = [
  {
    value: "100% Tailored",
    label: "Bespoke Architecture",
    desc: "Precision-engineered around exact operational workflows with zero commercial software lock-in.",
    icon: CheckCircle2,
  },
  {
    value: "Enterprise AI",
    label: "Embedded Intelligence",
    desc: "Autonomous multi-agent swarms, predictive analytics, and private domain-specific LLM copilots.",
    icon: Sparkles,
  },
  {
    value: "Cloud-Native",
    label: "Microservices Architecture",
    desc: "Elastic scalability containerized with Docker and Kubernetes, backed by zero-trust security.",
    icon: Layers,
  },
  {
    value: "SLA-Backed",
    label: "Production Reliability",
    desc: "Guaranteed 99.9% uptime SLA, automated test coverage, and 24/7 DevOps AMS maintenance.",
    icon: Cpu,
  },
];

const CLIENT_CHALLENGES = [
  {
    title: "Rigid Off-The-Shelf SaaS Workflow Constraints",
    text: "Pre-packaged software forces enterprises to alter specialized operational logic to fit software constraints rather than maximizing competitive efficiency.",
    icon: AlertOctagon,
  },
  {
    title: "Fragmented Legacy Silos & Disjointed Databases",
    text: "Critical operational, manufacturing, and billing data remains isolated across legacy silos, causing costly manual re-entry and delayed business reporting.",
    icon: Database,
  },
  {
    title: "AI Proof-of-Concept Failures & Hallucination Risks",
    text: "Generic public AI models fail in enterprise environments due to lack of private data pipelines, security guardrails, and deterministic business logic.",
    icon: Sparkles,
  },
  {
    title: "Escalating Monolithic Tech Debt & Slow Release Velocity",
    text: "Aging codebases become brittle over time, introducing critical security vulnerabilities, slow sprint cycles, and high risk during feature rollouts.",
    icon: TrendingDown,
  },
  {
    title: "Field Workforce Disconnection & Mobile Sync Bottlenecks",
    text: "Remote engineers, site supervisors, and warehouse teams struggle with clunky portals, zero offline support, and delayed synchronization with ERP backends.",
    icon: Smartphone,
  },
];

const PRACTICE_PILLARS = [
  {
    title: "Bespoke Enterprise Web & Mobile Applications",
    slug: "custom-software-application-development",
    href: "/services/software-development/custom-software-application-development",
    badge: "FULL-STACK DIGITAL ENGINEERING",
    icon: Code2,
    desc: "High-concurrency web portals and industrial-grade mobile applications built in React, TypeScript, Node.js, Python, and Flutter for seamless multi-device operations.",
    features: [
      "Enterprise full-stack web platforms (React, TypeScript, Next.js, Node.js, Go)",
      "Native & cross-platform mobile apps for field workforce enablement (Flutter, React Native)",
      "Granular role-based access governance (RBAC), SSO, and multi-factor authentication",
      "Real-time bidirectional integration with SAP S/4HANA, Zoho, and legacy ERPs",
    ],
    deliverable: "Production-ready cloud application, verified source code, and automated test suite.",
  },
  {
    title: "Custom AI & Intelligent Automation Systems",
    slug: "custom-ai-application-development",
    href: "/services/software-development/custom-ai-application-development",
    badge: "APPLIED AI & AGENTIC SWARMS",
    icon: Sparkles,
    desc: "Purpose-built machine learning models, autonomous multi-agent coordination swarms, intelligent document processing (IDP), and domain copilots.",
    features: [
      "Autonomous multi-agent swarms for complex workflow execution and document parsing",
      "Predictive analytics engines for preventive maintenance and inventory forecasting",
      "Intelligent Document Processing (IDP) with OCR and semantic extraction pipelines",
      "Private domain LLM copilots trained on enterprise knowledge with deterministic guardrails",
    ],
    deliverable: "Fine-tuned inferencing API, vectorized knowledge base, and model observability pipeline.",
  },
  {
    title: "Legacy Monolith Modernization & Microservices",
    slug: "modernization-api-integration",
    href: "/contact#form",
    badge: "CLOUD-NATIVE REFACTORING",
    icon: Cpu,
    desc: "Transforming rigid monolithic software into modular, containerized microservices architectures that reduce maintenance costs and unlock rapid release cycles.",
    features: [
      "Strangler-fig pattern monolith deconstruction into decoupled microservices",
      "High-throughput RESTful, GraphQL, and event-driven Kafka / RabbitMQ message brokers",
      "Containerization with Docker, Kubernetes orchestration, and Helm deployment charts",
      "Automated CI/CD deployment pipelines with zero-downtime canary rollouts",
    ],
    deliverable: "Modular microservices topology, automated deployment scripts, and migration audit logs.",
  },
  {
    title: "Enterprise API Middleware & System Integration",
    slug: "enterprise-api-integration",
    href: "/contact#form",
    badge: "SECURE INTEGRATION FABRIC",
    icon: Layers,
    desc: "High-throughput API gateways and integration middleware connecting enterprise ERP backends, customer self-service portals, and partner ecosystems.",
    features: [
      "Enterprise API gateway engineering with rate-limiting, OAuth2, and mutual TLS",
      "Real-time transactional webhooks and enterprise event streaming",
      "Legacy database bridging, automated data cleansing, and ETL pipelines",
      "Centralized API observability, SLA latency tracking, and error telemetry",
    ],
    deliverable: "Documented OpenAPI 3.0 specification, secure gateway, and live sandbox.",
  },
];

const PROPRIETARY_IP = [
  {
    name: "WOMS",
    fullName: "Work Order Management System",
    logo: "/woms.png",
    desc: "Streamlined work order allocation, real-time technician task tracking, and seamless ERP integration.",
    stat: "Real-Time Tracking",
    href: "/contact#form",
  },
  {
    name: "QMS",
    fullName: "Workshop Quality Management",
    logo: "/qms.png",
    desc: "AI-driven defect detection, smart KPI forecasting, and real-time component traceability.",
    stat: "AI Defect Detection",
    href: "/products/qms",
  },
  {
    name: "iFSM",
    fullName: "Field Service Management",
    logo: "/IFSM.png",
    desc: "Digitized field operations reducing customer call assignment time from 60 mins to under 2 mins.",
    stat: "60m → <2m Dispatch",
    href: "/contact#form",
  },
  {
    name: "e-CAS",
    fullName: "Enterprise Compliance & Audit System",
    logo: "/Acceleron_Short_Logo.png",
    desc: "Automated statutory compliance scheduling and audit evidence repository reducing admin burden by 40%.",
    stat: "-40% Admin Overhead",
    href: "/contact#form",
  },
];

const DELIVERY_FRAMEWORK = [
  {
    step: "01",
    phase: "Discovery & Architecture Blueprint",
    desc: "Comprehensive domain modeling, technical constraint mapping, data schema design, and user story definition.",
    deliverable: "Architecture Blueprint & Wireframes",
  },
  {
    step: "02",
    phase: "Iterative Agile Sprints & Prototyping",
    desc: "Bi-weekly sprint cadences delivering production-ready frontend components, microservices, and API contracts.",
    deliverable: "Sprint Releases & Working Demos",
  },
  {
    step: "03",
    phase: "Quality Assurance, VAPT & Stress Testing",
    desc: "Rigorous automated unit testing, end-to-end regression sweeps, ethical penetration testing, and load simulation.",
    deliverable: "VAPT Clearance & Test Suite",
  },
  {
    step: "04",
    phase: "Containerized CI/CD Rollout & DevOps AMS",
    desc: "Zero-downtime deployment onto cloud infrastructure, telemetry dashboard provisioning, and 24/7 SLA-driven application support.",
    deliverable: "Live Production Release & SLA AMS",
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
    q: "How does Acceleron ensure full intellectual property (IP) and source code ownership?",
    a: "All bespoke software engineered by Acceleron is 100% owned by the client upon project completion. We transfer complete proprietary rights, source code repositories, design artifacts, and deployment keys with zero third-party licensing dependencies or recurring platform royalties.",
  },
  {
    q: "Can your custom applications integrate with our existing SAP or ERP systems?",
    a: "Yes. Our engineering practice specializes in building secure, bidirectional connectors into SAP ECC, S/4HANA, Zoho, and legacy databases utilizing standard RFC, BAPI, OData, and custom RESTful API middleware for seamless real-time data flow.",
  },
  {
    q: "What software development methodology and tech stack do you utilize?",
    a: "We follow Agile/Scrum with bi-weekly sprint reviews and continuous integration. Our modern stack includes TypeScript, React, Next.js, Node.js, Python, Java, Go, PostgreSQL, Redis, Docker, and Kubernetes hosted securely on AWS, Azure, or GCP.",
  },
  {
    q: "How do you approach data privacy and security when building Custom AI solutions?",
    a: "We build enterprise AI applications using private cloud inferencing and secure Retrieval-Augmented Generation (RAG). Your proprietary enterprise data is never used to train public foundational models, and all interactions comply with strict ISO 27001 and DPDP guidelines.",
  },
  {
    q: "What warranty and post-launch maintenance support does Acceleron provide?",
    a: "Every project includes a post-launch warranty period followed by customizable Application Management Services (AMS) SLAs covering 24/7 bug triage, performance tuning, security patching, and continuous feature enhancement.",
  },
];

function CustomSoftwareDevelopmentPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* ═══════════════════ FIXED CURTAIN HERO BANNER ═══════════════════ */}
      <PageHero
        badge="DIGITAL PRODUCT ENGINEERING & APPLIED AI"
        title="Custom Software Development & Enterprise AI Solutions"
        subtitle="Acceleron architects scalable custom web platforms, domain-specific AI copilots, and cloud-native microservices engineered to streamline complex industrial workflows and deliver quantifiable business ROI."
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Custom Software" },
        ]}
        image="/IT & Custom Solutions/IT & Custom Solutions - Acceleron Solutions.png"
        ctaText="Initiate Engineering Scoping"
        ctaHref="/contact#form"
        secondaryCtaText="Explore Applied AI"
        secondaryCtaHref="/services/software-development/custom-ai-application-development"
      />

      {/* ═══════════════════ CONTINUOUS CURTAIN SHEET ═══════════════════ */}
      <div className="relative z-10 bg-background w-full">
        {/* ═══════════════════ SECTION 1: KEY METRICS ═══════════════════ */}
        <section className="relative bg-background py-10 sm:py-14 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-border/60 gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-1">
                  Engineering Track Record
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Key Metrics Driving Enterprise Impact
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                Positioned to deliver bespoke digital craftsmanship, production-ready AI models, and mission-critical high-scale reliability.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {SOFTWARE_METRICS.map((metric, idx) => (
                <Reveal key={metric.label} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/80 bg-card p-5 sm:p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="h-8 w-8 rounded-md bg-muted text-foreground flex items-center justify-center">
                          <metric.icon className="h-4 w-4" />
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase">
                          Standard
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
                  Overcoming Software Bottlenecks &amp; Operational Friction
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Off-the-shelf software rarely accommodates complex industrial business logic. Our bespoke engineering practice solves process fragmentation through tailor-made digital systems.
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
                    Specialized Software Disciplines
                  </div>
                </Reveal>
                <Reveal delay={0.05}>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                    Core Practice Capabilities &amp; Solutions
                  </h2>
                </Reveal>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                From bespoke full-stack applications and applied AI copilots to microservices modernization and enterprise integration fabrics.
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

        {/* ═══════════════════ SECTION 4: PROPRIETARY IP & PLATFORMS ═══════════════════ */}
        <section className="relative py-12 sm:py-16 bg-muted/20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <Reveal>
                <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
                  Accelerated Frameworks
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Proprietary Enterprise IP &amp; Platforms
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Battle-tested digital platforms and domain frameworks developed by Acceleron to accelerate enterprise deployment and reduce development cycles.
                </p>
              </Reveal>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {PROPRIETARY_IP.map((ip, idx) => (
                <Reveal key={ip.name} delay={idx * 0.05} className="h-full">
                  <div className="rounded-lg border border-border/80 bg-card p-5 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-2xs group">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="h-10 w-24 rounded-md bg-muted px-2 py-1 flex items-center justify-center border border-border/60">
                          <img
                            src={getAssetUrl(ip.logo)}
                            alt={ip.name}
                            loading="lazy"
                            decoding="async"
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-brand-red/10 text-brand-red">
                          {ip.stat}
                        </span>
                      </div>

                      <div className="text-[11px] font-mono uppercase tracking-wider text-brand-red font-semibold mb-1">
                        {ip.name}
                      </div>

                      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-2 leading-snug group-hover:text-brand-red transition-colors">
                        {ip.fullName}
                      </h3>

                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {ip.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between">
                      <Link
                        to={ip.href as any}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark transition-colors ml-auto"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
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
                  Engineering Lifecycle
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Phased Software Delivery Framework
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Our structured 4-phase agile engineering framework ensures transparent sprint cadences, automated test coverage, and seamless production cutovers.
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
                  Delivering Digital Excellence for Industry Leaders
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                  Trusted by heavy engineering giants, manufacturing leaders, and high-growth digital organizations.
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
                  Key considerations regarding IP ownership, ERP integration, development methodology, and post-launch AMS.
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
                  Schedule an Enterprise Software Scoping Session
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
                  Engage directly with our senior software architects and AI engineers to evaluate your product roadmap, design custom ERP integration middleware, or scope bespoke enterprise applications.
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
                  <span>Full IP Ownership</span>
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

import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState, useMemo } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Cpu,
  Cloud,
  ShieldCheck,
  LineChart,
  Boxes,
  Blocks,
  Rocket,
  Compass,
  Layers,
  Code2,
  Wrench,
  HeartPulse,
  ShoppingBag,
  Truck,
  GraduationCap,
  Landmark,
  Banknote,
  HardHat,
  Factory,
  Flame,
  MapPin,
  Mail,
  Phone,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Menu,
  X,
  Play,
  Zap,
  Globe,
  Users,
  Award,
  Briefcase,
  Database,
  Palette,
  Clock,
  ArrowDown,
  Star,
  TrendingUp,
  Building2,
  Lightbulb,
  Target,
  Sun,
  Moon,
  Pickaxe,
  Activity,
  Server,
  CheckCircle2,
} from "lucide-react";

import {
  LinkedInIcon,
  XTwitterIcon,
  GitHubIcon,
  InstagramIcon,
  SAPLogo,
  ZohoLogo,
  AWSLogo,
  MicrosoftLogo,
  DockerLogo,
  KubernetesLogo,
  PythonLogo,
  NodejsLogo,
  ReactLogo,
  NextjsLogo,
  OpenAILogo,
  SnowflakeLogo,
  FlutterLogo,
  PowerBILogo,
  DatabricksLogo,
} from "../components/ui/Icons";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import {
  useMouseParallax,
  Reveal,
  CharReveal,
  InitialLoader,
  MagneticButton,
  Counter,
} from "../components/ui/Animations";
import { HomeContactForm } from "../components/ui/HomeContactForm";
import { Nav, PRODUCTS } from "../components/layout/Nav";
import { getAssetUrl } from "../lib/assets";
import { AboutImageSlider } from "../components/ui/AboutImageSlider";
import {
  WhyChooseUs,
  CSRSection,
  GlobalPresence,
  InsightsSection,
} from "../components/home/HomeSections";
import { OurValuesSection } from "../components/ui/OurValuesGrid";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Acceleron Solutions — Engineering Digital Excellence" },
      {
        name: "description",
        content:
          "Enterprise transformation through SAP S/4HANA, Zoho Suite, Cloud Infrastructure, and Custom Software Engineering. Backed by Gainwell's 80-year industrial pedigree.",
      },
    ],
  }),
  component: Home,
});

/* ═══════════════════ HERO ═══════════════════ */

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.65, 0.95], [1, 0.9, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="tcs-sticky-hero sticky top-0 z-0 h-[100svh] min-h-[640px] w-full overflow-hidden bg-black"
    >
      {/* Background Video Looping */}
      <div className="absolute inset-0 z-0">
        <video
          src={getAssetUrl("/Hero_BG_Video.mp4")}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-95"
        />

        {/* Directional contrast scrim on left */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />
      </div>

      {/* Floating ambient decorative orbs */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-brand-red/10 blur-[120px] animate-float-gentle" />
        <div
          className="absolute top-1/3 right-10 h-56 w-56 rounded-full bg-blue-500/8 blur-[100px] animate-float-gentle"
          style={{ animationDelay: "4s" }}
        />
        <div
          className="absolute bottom-20 left-1/4 h-40 w-40 rounded-full bg-violet-500/6 blur-[90px] animate-float-gentle"
          style={{ animationDelay: "8s" }}
        />
      </div>

      {/* Text overlay & CTAs — Stationary TCS Hero */}
      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] w-full items-center pt-24 sm:pt-28 pb-12"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.25em] text-white/90 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red" />
            </span>
            ACCELERATING TRANSFORMATION. IGNITING INNOVATION.
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 sm:mt-7 max-w-3xl text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight text-white"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.3)" }}
          >
            Built on Legacy.{" "}
            <span className="text-white drop-shadow-sm">
              Driven by Innovation.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg md:text-xl font-normal text-white/90 leading-relaxed tracking-tight"
            style={{ textShadow: "0 1px 8px rgba(0,0,0,0.3)" }}
          >
            Acceleron Solutions combines SAP and Zoho consulting, predictive AI, and scalable custom software to solve complex operational challenges and deliver measurable business value.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-red hover:bg-brand-red-dark px-7 py-3.5 sm:py-4 text-sm font-semibold text-white shadow-lg shadow-brand-red/25 transition-all hover:scale-105"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link
              to="/services"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-7 py-3.5 sm:py-4 text-sm font-medium text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white/30"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full border border-white/25 transition-transform group-hover:scale-110">
                <Layers className="h-3 w-3 text-white/80" />
              </span>
              <span>Explore Our Services</span>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-medium">Scroll</span>
        <div className="h-8 w-5 rounded-full border border-white/25 flex justify-center pt-1.5">
          <motion.div
            className="h-1.5 w-1.5 rounded-full bg-white/60"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════ KEY METRICS COUNTER BAR ═══════════════════ */

const KEY_METRICS = [
  {
    metric: "Enterprise Projects",
    value: 120,
    suffix: "+",
    desc: "Digital systems delivered on time across heavy industry & conglomerates",
    icon: Briefcase,
  },
  {
    metric: "Strategic Clients",
    value: 35,
    suffix: "+",
    desc: "Global OEMs and heavy engineering leaders trusting Acceleron",
    icon: Building2,
  },
  {
    metric: "Certified Engineers",
    value: 250,
    suffix: "+",
    desc: "In-house solution architects across SAP, Zoho, Cloud & AI labs",
    icon: Users,
  },
  {
    metric: "Managed Support",
    isSupport: true,
    desc: "Round-the-clock SLA-backed enterprise NOC & AMS monitoring",
    icon: Clock,
  },
];

function KeyMetricsBar() {
  return (
    <section
      id="at-a-glance"
      aria-label="Acceleron at a Glance"
      className="relative overflow-hidden bg-background py-14 sm:py-20 border-b border-border/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] text-brand-red mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red" />
                </span>
                Acceleron at a Glance
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Key Metrics Driving Enterprise Impact
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed">
              Positioned to deliver end-to-end digital transformation, certified enterprise consulting, and mission-critical 24/7 reliability.
            </p>
          </Reveal>
        </div>

        {/* STAT DECK: Compact 2x2 on mobile, 4 columns on desktop */}
        <Reveal delay={0.15}>
          <div className="relative rounded-lg border border-border/80 bg-border/60 shadow-xs overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px">
              {KEY_METRICS.map((item) => (
                <div
                  key={item.metric}
                  className="group relative bg-card p-5 sm:p-6 lg:p-7 flex flex-col justify-between hover:bg-muted/40 transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                        {item.metric}
                      </span>
                      <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-md bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red shadow-2xs shrink-0">
                        <item.icon className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-brand-red">
                      {item.isSupport ? (
                        <span className="tabular-nums flex items-baseline">
                          <Counter to={24} duration={1.6} />
                          <span className="text-foreground/40 mx-1 font-bold">/</span>
                          <Counter to={7} duration={1.6} />
                        </span>
                      ) : (
                        <span className="tabular-nums flex items-baseline">
                          <Counter to={item.value ?? 0} duration={1.8} />
                          <span className="text-brand-red ml-0.5 font-bold">{item.suffix}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-[11px] sm:text-xs text-muted-foreground leading-relaxed border-t border-border/50 pt-2.5 sm:pt-3">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════ ABOUT TEASER ═══════════════════ */

function AboutTeaser() {
  return (
    <section className="relative overflow-hidden bg-background py-16 sm:py-24 border-b border-border/60 w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10 w-full min-w-0">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full min-w-0">
          {/* Narrative & Story */}
          <div className="lg:col-span-5 space-y-5 w-full min-w-0">
            <Reveal>
              <div className="text-xs uppercase tracking-[0.35em] text-brand-red font-bold">
                About Acceleron Solutions
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-[1.15] tracking-tight">
                Empowering Enterprises with Grounded Digital Innovation
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="space-y-3 text-muted-foreground text-xs sm:text-sm md:text-base leading-relaxed">
                <p>
                  As the technology arm of the Gainwell Group, Acceleron Solutions delivers bespoke SAP consulting, full-stack Zoho business automation, predictive AI systems, and enterprise software built for scale.
                </p>
                <p>
                  We bridge deep industrial domain knowledge with modern technology to solve complex operational challenges and unlock measurable P&L value.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-md border border-border bg-muted/30 p-3.5 sm:p-4 border-l-4 border-l-brand-red w-full min-w-0">
                <p className="text-xs sm:text-sm text-foreground/90 italic font-medium leading-relaxed">
                  "Our Vision: Be a trusted solution partner to our clients, delivering industry-leading digital transformation and long-term business impact."
                </p>
              </div>
            </Reveal>

            {/* Mini Stats Ribbon */}
            <Reveal delay={0.25}>
              <div className="grid grid-cols-3 gap-2 sm:gap-3.5 pt-1 w-full min-w-0">
                <div className="rounded-md border border-border bg-card p-2 sm:p-3.5 border-l-2 border-l-brand-red shadow-2xs">
                  <div className="text-xs sm:text-sm font-bold text-foreground">Global Delivery</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">Hubs & Network</div>
                </div>
                <div className="rounded-md border border-border bg-card p-2 sm:p-3.5 border-l-2 border-l-brand-red shadow-2xs">
                  <div className="text-xs sm:text-sm font-bold text-foreground">Full-Stack</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">Enterprise Tech</div>
                </div>
                <div className="rounded-md border border-border bg-card p-2 sm:p-3.5 border-l-2 border-l-brand-red shadow-2xs">
                  <div className="text-xs sm:text-sm font-bold text-foreground">100%</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">Outcome Driven</div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Visual Showcase (Image ABOVE CTA) */}
          <div className="lg:col-span-7 flex flex-col w-full min-w-0">
            <Reveal delay={0.2}>
              <AboutImageSlider />

              {/* Docked CTA Card */}
              <div className="mt-4 sm:mt-5 p-4 sm:p-5 rounded-lg border border-border bg-card shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3.5 w-full min-w-0">
                <div className="text-center sm:text-left">
                  <div className="text-xs sm:text-sm font-bold text-foreground">Discover Our Story & Heritage</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">80+ years industrial excellence & leadership</div>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark text-white px-6 py-2.5 text-xs sm:text-sm font-semibold shadow-xs transition-colors w-full sm:w-auto shrink-0"
                >
                  <span>Know More</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ SERVICES ═══════════════════ */

const SERVICES = [
  {
    icon: Database,
    t: "SAP Modernization & Consulting",
    d: "S/4HANA, BTP, RISE — end-to-end cloud ERP transformation and legacy system modernization for agile enterprise management.",
    url: "/services/sap",
    img: "/services/sap-hub-cover.webp",
    badge: "Core Practice",
  },
  {
    icon: Blocks,
    t: "Zoho Suite Enterprise Automation",
    d: "Rapid business applications across finance, operations, and customer experience — deployed in weeks, not quarters.",
    url: "/services/zoho",
    img: "/services/zoho-experts.webp",
    badge: "Premium Partner",
  },
  {
    icon: Server,
    t: "ManageEngine ITSM & Infrastructure",
    d: "ITIL-aligned service desk software, endpoint control, and 24/7 network observability for seamless IT operations.",
    url: "/services/manageengine",
    img: "/services/ManageEngine-Acceleron Solutions.png",
    badge: "Authorized COE",
  },
  {
    icon: Layers,
    t: "Custom Software Engineering",
    d: "Scalable, enterprise-grade platforms built in React, Node, and Flutter with product-grade craftsmanship and cloud architecture.",
    url: "/services/software-development/custom-software-application-development",
    img: "/services/custom-software-development.webp",
    badge: "Full-Stack COE",
  },
  {
    icon: LineChart,
    t: "Analytics & Applied AI",
    d: "From operational executive dashboards to generative AI agents. Turn fragmented operational data into strategic direction.",
    url: "/services/software-development/custom-ai-application-development",
    img: "/services/analytics-ai.webp",
    badge: "Cognitive AI",
  },
  {
    icon: Cpu,
    t: "IT & Cloud Infrastructure",
    d: "Resilient cloud, hybrid, and on-premises environments built on AWS, Azure, and Kubernetes — designed for 99.99% uptime.",
    url: "/services/it-infrastructure/it-infrastructure-services",
    img: "/services/it-n-cloud-infrastructure.webp",
    badge: "Multi-Cloud",
  },
  {
    icon: ShieldCheck,
    t: "Cyber Security & IOT Systems",
    d: "Zero-trust security architectures, SOC modernization, and automated compliance built for industrial OT and corporate networks.",
    url: "/services/it-infrastructure/network-security-implementation",
    img: "/services/cybersecurity.webp",
    badge: "ISO 27001",
  },
];

function Services() {
  const [showAllServices, setShowAllServices] = useState(false);

  return (
    <section id="services" className="relative overflow-hidden bg-background py-16 sm:py-24 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.4em] text-brand-red font-bold">Services & Practice Areas</div>
        </Reveal>
        <div className="mt-4 sm:mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal delay={0.1}>
            <h2 className="max-w-3xl text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-foreground">
              A Full-Stack Partner for the Intelligent Enterprise
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-muted-foreground">
              Comprehensive technology services spanning executive advisory, greenfield deployment, cloud migration, and 24/7 SLA-backed managed AMS.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 sm:mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <div
              key={s.t}
              className={`${i === 0 ? "lg:col-span-2" : ""} ${
                i >= 4 && !showAllServices ? "hidden sm:block" : "block"
              }`}
            >
              <Reveal delay={i * 0.05} className="h-full">
                <Link
                  to={s.url as any}
                  className="group relative overflow-hidden rounded-lg h-[320px] sm:h-[380px] block cursor-pointer border border-border/80 hover:border-slate-400 dark:hover:border-slate-600 transition-all duration-300 shadow-xs"
                >
                  {s.img.toLowerCase().includes("logo") ? (
                    <div className="absolute inset-0 flex items-center justify-center p-8 z-0 bg-slate-900">
                      <div className="relative bg-white px-7 py-5 rounded-md shadow-lg mb-12">
                        <img
                          src={getAssetUrl(s.img)}
                          alt={s.t}
                          className="h-12 sm:h-14 w-auto max-w-[200px] object-contain"
                        />
                      </div>
                    </div>
                  ) : (
                    <img
                      src={getAssetUrl(s.img)}
                      alt={s.t}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  {/* Dark Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20" />

                  {/* Content Container */}
                  <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-between z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-black/60 text-white backdrop-blur-md border border-white/20">
                        {s.badge}
                      </span>
                      <span className="h-7 w-7 rounded-full bg-white/10 flex items-center justify-center text-white/90 group-hover:bg-brand-red group-hover:text-white transition-all">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-2.5">
                        <div className="h-9 w-9 bg-white/10 backdrop-blur-md rounded-md flex items-center justify-center text-white border border-white/20 group-hover:bg-brand-red transition-colors shrink-0">
                          <s.icon className="h-4.5 w-4.5" />
                        </div>
                        <h3 className="text-base sm:text-lg md:text-xl font-bold text-white leading-snug">
                          {s.t}
                        </h3>
                      </div>

                      <p className="text-white/80 text-xs sm:text-sm mb-3 leading-relaxed line-clamp-2">
                        {s.d}
                      </p>

                      <div className="flex items-center gap-1.5 font-semibold text-xs text-red-300 group-hover:text-white transition-colors">
                        <span>Explore Practice</span>
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </div>
          ))}
        </div>

        {SERVICES.length > 4 && (
          <div className="sm:hidden mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllServices(!showAllServices)}
              className="inline-flex items-center gap-2 text-xs font-bold text-brand-red py-2.5 px-6 rounded-full border border-brand-red/30 bg-brand-red/5"
              aria-expanded={showAllServices}
            >
              <span>{showAllServices ? "Show fewer services" : `+ View all ${SERVICES.length} services`}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${showAllServices ? "rotate-180" : ""}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ═══════════════════ TECHNOLOGY ECOSYSTEM ═══════════════════ */

const TECH_CATEGORIES = [
  {
    category: "Enterprise Platforms",
    desc: "Core business backbones with certified practice architects",
    items: [
      { name: "SAP S/4HANA", tag: "Clean-Core ERP", Logo: SAPLogo },
      { name: "RISE with SAP", tag: "Cloud Transformation", Logo: SAPLogo },
      { name: "Zoho One Suite", tag: "Enterprise Automation", Logo: ZohoLogo },
      { name: "Microsoft 365", tag: "Workplace & IAM", Logo: MicrosoftLogo },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    desc: "Mission-critical architectures designed for 99.99% availability",
    items: [
      { name: "Amazon Web Services", tag: "Advanced Consulting", Logo: AWSLogo },
      { name: "Microsoft Azure", tag: "Hybrid Cloud", Logo: MicrosoftLogo },
      { name: "Docker", tag: "Microservices", Logo: DockerLogo },
      { name: "Kubernetes", tag: "Container Clusters", Logo: KubernetesLogo },
    ],
  },
  {
    category: "Data & Cognitive AI",
    desc: "Transforming raw telemetry and relational data into predictive intelligence",
    items: [
      { name: "OpenAI Models", tag: "Agentic Systems", Logo: OpenAILogo },
      { name: "Snowflake", tag: "Cloud Warehousing", Logo: SnowflakeLogo },
      { name: "Databricks", tag: "Lakehouse Analytics", Logo: DatabricksLogo },
      { name: "Microsoft Power BI", tag: "Executive BI", Logo: PowerBILogo },
    ],
  },
  {
    category: "Modern Software Engineering",
    desc: "High-performance full-stack architectures engineered for scale",
    items: [
      { name: "Python", tag: "ML & Microservices", Logo: PythonLogo },
      { name: "Node.js", tag: "Real-Time APIs", Logo: NodejsLogo },
      { name: "React", tag: "Enterprise UI", Logo: ReactLogo },
      { name: "Flutter", tag: "Cross-Platform Mobile", Logo: FlutterLogo },
    ],
  },
];

function TechnologyEcosystem() {
  return (
    <section className="relative overflow-hidden bg-muted/20 py-16 sm:py-24 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-red mb-3">
              Certified Technology Stack
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              The Technology Stack Behind Intelligent Enterprises
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base mt-3 leading-relaxed">
              We leverage market-leading enterprise platforms, modern cloud frameworks, and cognitive AI to build resilient, future-ready architectures.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECH_CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.category} delay={idx * 0.08}>
              <div className="rounded-lg border border-border bg-card p-5 sm:p-6 h-full flex flex-col justify-between shadow-2xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors">
                <div>
                  <h3 className="text-base font-bold text-foreground mb-1">{cat.category}</h3>
                  <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{cat.desc}</p>
                  <div className="space-y-2.5 pt-3 border-t border-border/50">
                    {cat.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between p-2 rounded-md bg-muted/40 hover:bg-muted/70 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="h-6 w-6 rounded bg-card flex items-center justify-center shrink-0 border border-border/40">
                            <item.Logo className="h-3.5 w-3.5 text-foreground" />
                          </div>
                          <span className="text-xs font-semibold text-foreground truncate">{item.name}</span>
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground shrink-0 pl-1">{item.tag}</span>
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
  );
}

/* ═══════════════════ INDUSTRIES ═══════════════════ */

const INDUSTRIES = [
  {
    t: "Mining & Heavy Minerals",
    desc: "Pit-to-port ERP systems, fleet telemetry, heavy asset predictive maintenance, and mine safety automation.",
    icon: Pickaxe,
    img: "/core-industry/mining-industry.webp",
    href: "/industries/mining",
    badge: "2 Case Studies",
  },
  {
    t: "Discrete Manufacturing",
    desc: "Smart factory automation, overall equipment effectiveness (OEE) tracking, shop-floor IoT, and discrete manufacturing ERP.",
    icon: Factory,
    img: "/core-industry/manufacturing-industry.webp",
    href: "/industries/discrete-manufacturing",
    badge: "3 Case Studies",
  },
  {
    t: "Capital Goods & Equipment",
    desc: "Engineer-to-Order (ETO) project systems, field service management, workshop QMS, and heavy machinery warranty tracking.",
    icon: Boxes,
    img: "/core-industry/capital-goods-industry.webp",
    href: "/industries/capital-goods",
    badge: "3 Case Studies",
  },
  {
    t: "Transportation & Logistics",
    desc: "End-to-end supply chain visibility, fleet route optimization, tyre health monitoring, and automated warehouse management.",
    icon: Truck,
    img: "/core-industry/transportation-logistics-industry.webp",
    href: "/industries/transportation-services-logistics",
    badge: "2 Case Studies",
  },
  {
    t: "Healthcare & Life Sciences",
    desc: "Precision technologies, material traceability, electronic batch records, and automated regulatory compliance.",
    icon: Activity,
    img: "/core-industry/healthcare-industry.webp",
    href: "/industries/healthcare",
    badge: "1 Case Study",
  },
  {
    t: "Engineering & Construction",
    desc: "Large-scale project lifecycle management, contractor safety compliance, CWMS, and site workforce tracking.",
    icon: Building2,
    img: "/core-industry/engineering-construction-industry.webp",
    href: "/industries/engineering-construction-operations",
    badge: "2 Case Studies",
  },
];

function Industries() {
  return (
    <section id="industries" className="relative overflow-hidden bg-background py-16 sm:py-24 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.4em] text-brand-red font-bold">Core Industry Sectors</div>
        </Reveal>
        <div className="mt-4 sm:mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal delay={0.1}>
            <h2 className="max-w-3xl text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-foreground">
              Deep Domain Expertise Across Core Industrial Sectors
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-muted-foreground">
              Proven digital core transformations and specialized operational platforms delivering concrete P&amp;L impact.
            </p>
          </Reveal>
        </div>
        <div className="mt-10 sm:mt-16 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {INDUSTRIES.map((it, i) => (
            <Reveal key={it.t} delay={i * 0.06}>
              <Link
                to={it.href as any}
                className="group relative overflow-hidden rounded-lg h-[320px] sm:h-[340px] block cursor-pointer border border-border/80 hover:border-slate-400 dark:hover:border-slate-600 shadow-xs transition-all duration-300"
              >
                <img
                  src={it.img}
                  alt={it.t}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/15" />

                <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-between z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-black/60 text-white backdrop-blur-md border border-white/20">
                      {it.badge}
                    </span>
                    <span className="h-7 w-7 rounded-full bg-white/10 flex items-center justify-center text-white/90 group-hover:bg-brand-red group-hover:text-white transition-all">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="h-9 w-9 bg-white/10 backdrop-blur-md rounded-md flex items-center justify-center text-white border border-white/20 group-hover:bg-brand-red transition-colors shrink-0">
                        <it.icon className="h-4.5 w-4.5" />
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-red-200 transition-colors">
                        {it.t}
                      </h3>
                    </div>

                    <p className="text-white/80 text-xs sm:text-sm mb-3 leading-relaxed line-clamp-2">
                      {it.desc}
                    </p>

                    <div className="flex items-center gap-1.5 text-red-300 font-semibold text-xs group-hover:text-white transition-colors">
                      <span>Explore Sector &amp; Case Studies</span>
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ OUR SELECTED CLIENTELE ═══════════════════ */

interface ClienteleItem {
  name: string;
  src: string;
  scale?: number;
}

const CLIENTELE_ROW_1: ClienteleItem[] = [
  { name: "Caterpillar", src: "/clientele/uniform/caterpillar.png", scale: 1 },
  { name: "Gainwell CAT", src: "/clientele/uniform/gainwell-cat.png", scale: 1.05 },
  { name: "SEM (A Caterpillar Brand)", src: "/clientele/uniform/sem.png", scale: 1.05 },
  { name: "Trimble", src: "/clientele/uniform/trimble.png", scale: 1 },
  { name: "SITECH", src: "/clientele/uniform/sitech.png", scale: 1 },
  { name: "TIL - Tractors India Limited", src: "/clientele/uniform/til.png", scale: 1.05 },
  { name: "TMC", src: "/clientele/uniform/tmc.png", scale: 1.05 },
  { name: "PCM - Parasea Coal Mining", src: "/clientele/uniform/pcm.png", scale: 1 },
  { name: "Resurgent Mining Solutions", src: "/clientele/uniform/resurgent-mining.png", scale: 1 },
  { name: "Knowteq Equipcare", src: "/clientele/uniform/knowteq-equipcare.png", scale: 1.1 },
  { name: "Tulip Compression", src: "/clientele/uniform/tulip-compression.png", scale: 1.4 },
  { name: "BMW Industries Limited", src: "/clientele/uniform/bmw-industries.png", scale: 1 },
  { name: "Shyam Steel", src: "/clientele/uniform/shyam-steel.png", scale: 1.05 },
  { name: "Amit Metaliks", src: "/clientele/uniform/amit-metaliks.png", scale: 1.05 },
];

const CLIENTELE_ROW_2: ClienteleItem[] = [
  { name: "PCBL Chemical", src: "/clientele/uniform/pcbl.png", scale: 1.15 },
  { name: "M P Birla Group", src: "/clientele/uniform/mp-birla.png", scale: 1 },
  { name: "Star Cement", src: "/clientele/uniform/star-cement.png", scale: 1.25 },
  { name: "MAX Cement", src: "/clientele/uniform/max-cement.png", scale: 1 },
  { name: "Century Plyboards", src: "/clientele/uniform/century-plyboards.png", scale: 2.15 },
  { name: "Skipper Pipes", src: "/clientele/uniform/skipper-pipes.png", scale: 1.35 },
  { name: "Neoceram", src: "/clientele/uniform/neoceram.png", scale: 1.05 },
  { name: "Ameya Technologies", src: "/clientele/uniform/ameya-tech.png", scale: 1.6 },
  { name: "mjunction", src: "/clientele/uniform/mjunction.png", scale: 1.05 },
  { name: "Livpure", src: "/clientele/uniform/livpure.png", scale: 1.6 },
  { name: "Linc", src: "/clientele/uniform/linc.png", scale: 1.15 },
  { name: "MDH", src: "/clientele/uniform/mdh.png", scale: 1 },
  { name: "Viacom 18", src: "/clientele/uniform/viacom-18.png", scale: 1.35 },
];

function OurSelectedClientele() {
  return (
    <section id="clientele" className="relative overflow-hidden bg-background py-16 sm:py-20 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
          <div className="max-w-2xl text-left">
            <Reveal>
              <div className="text-xs uppercase tracking-[0.4em] text-brand-red font-bold mb-3">
                Strategic Partnerships
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                Our Selected Clientele
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-3 max-w-xl">
                Trusted by global OEMs, heavy engineering conglomerates, infrastructure leaders, and forward-thinking enterprises across core industrial sectors.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <Link
              to="/clients"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-xs sm:text-sm text-foreground font-semibold shadow-2xs transition-colors self-start md:self-end"
            >
              <span>Explore All 35+ Clients</span>
              <ArrowRight className="h-4 w-4 text-brand-red" />
            </Link>
          </Reveal>
        </div>

        {/* Continuous Horizontal Scrolling Tracks with Fade Masks */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] py-2">
          {/* Row 1 - Smoothly scrolls to the left */}
          <div className="animate-marquee-left gap-4 sm:gap-5 mb-4 sm:mb-5">
            {[...CLIENTELE_ROW_1, ...CLIENTELE_ROW_1].map((client, idx) => (
              <div
                key={`${client.name}-r1-${idx}`}
                className="group shrink-0 relative flex items-center justify-center p-2.5 sm:p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white shadow-2xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors w-44 sm:w-52 md:w-56 h-20 sm:h-22 md:h-24 text-center overflow-hidden"
              >
                <img
                  src={getAssetUrl(client.src)}
                  alt={client.name}
                  title={client.name}
                  loading="lazy"
                  decoding="async"
                  style={{ transform: client.scale ? `scale(${client.scale})` : undefined }}
                  className="w-full h-full max-h-12 sm:max-h-14 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>

          {/* Row 2 - Smoothly scrolls to the right */}
          <div className="animate-marquee-right gap-4 sm:gap-5">
            {[...CLIENTELE_ROW_2, ...CLIENTELE_ROW_2].map((client, idx) => (
              <div
                key={`${client.name}-r2-${idx}`}
                className="group shrink-0 relative flex items-center justify-center p-2.5 sm:p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white shadow-2xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors w-44 sm:w-52 md:w-56 h-20 sm:h-22 md:h-24 text-center overflow-hidden"
              >
                <img
                  src={getAssetUrl(client.src)}
                  alt={client.name}
                  title={client.name}
                  loading="lazy"
                  decoding="async"
                  style={{ transform: client.scale ? `scale(${client.scale})` : undefined }}
                  className="w-full h-full max-h-12 sm:max-h-14 object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ CONTACT ═══════════════════ */

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-muted/20 py-16 sm:py-24 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-10 sm:gap-16">
          <Reveal delay={0.1}>
            <div className="rounded-lg border border-border bg-card p-6 sm:p-8 md:p-10 shadow-xs">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-red mb-3">
                Send an Inquiry
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6 sm:mb-8">
                Connect With Our Practice Directors
              </h2>
              <HomeContactForm />
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-col justify-between h-full py-2 sm:py-4">
              <div>
                <Reveal>
                  <div className="text-xs uppercase tracking-[0.4em] text-brand-red font-bold">Connect</div>
                </Reveal>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 sm:mt-4 mb-4 sm:mb-6 leading-tight tracking-tight">
                  Let's Engineer Your Next Chapter
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
                  Whether you are planning an enterprise S/4HANA migration, automating workflows with Zoho One, or architecting custom predictive systems, our solution directors are ready to advise.
                </p>
              </div>

              <div className="space-y-6 mt-8">
                <div className="rounded-lg border border-border bg-card p-5 sm:p-6 shadow-2xs">
                  <div className="text-xs uppercase tracking-wider font-bold text-brand-red mb-3">Direct Contact</div>
                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-md bg-brand-red/10 flex items-center justify-center shrink-0">
                        <Phone className="h-4 w-4 text-brand-red" />
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 font-semibold text-foreground">
                        <a href="tel:03335346200" className="hover:text-brand-red transition-colors">
                          033-35346200
                        </a>
                        <span className="text-muted-foreground">/</span>
                        <a href="tel:03335346222" className="hover:text-brand-red transition-colors">
                          033-35346222
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-md bg-brand-red/10 flex items-center justify-center shrink-0">
                        <Mail className="h-4 w-4 text-brand-red" />
                      </div>
                      <a
                        href="mailto:enquiry@acceleronsolutions.io"
                        className="font-semibold text-foreground hover:text-brand-red transition-colors break-all"
                      >
                        enquiry@acceleronsolutions.io
                      </a>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4">Global Delivery Hubs</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-sm">
                    {[
                      "Kolkata Global HQ & CoE",
                      "Delhi NCR Executive Hub",
                      "North America (USA Hub)",
                      "APAC & International Network",
                    ].map((loc, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-muted-foreground group/loc hover:text-foreground transition-colors cursor-default"
                      >
                        <div className="h-6 w-6 rounded-md bg-brand-red/10 flex items-center justify-center shrink-0 group-hover/loc:bg-brand-red/20 transition-colors">
                          <MapPin className="h-3.5 w-3.5 text-brand-red" />
                        </div>
                        <span className="text-xs font-medium">{loc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative w-full overflow-x-clip">
      <AnimatePresence>
        {loading && <InitialLoader onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      <main className="relative min-h-screen overflow-x-clip bg-background">
        <Hero />
        {/* TCS Curtain Reveal Sheet - Rolls up over sticky hero */}
        <div className="relative z-10 bg-background w-full shadow-[0_-25px_60px_rgba(0,0,0,0.4)] border-t border-border/80">
          <KeyMetricsBar />
          <AboutTeaser />
          <Services />
          <TechnologyEcosystem />
          <Industries />
          <OurSelectedClientele />
          <WhyChooseUs />
          <OurValuesSection />
          <CSRSection />
          <GlobalPresence />
          <InsightsSection />
          <Contact />
        </div>
      </main>
    </div>
  );
}

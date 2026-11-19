import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  ShoppingBag,
  Wrench,
  Boxes,
  ShieldCheck,
  Layers,
  Code2,
  Briefcase,
  Building2,
  Users,
  Factory,
  Truck,
  Brain,
  Award,
  Leaf,
  Blocks,
  Activity,
  Server,
} from "lucide-react";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Link, useLocation } from "@tanstack/react-router";
import { ZohoLogo } from "../ui/Icons";
import { SUB_SERVICES_DATA } from "../../data/servicesData";
import { getAssetUrl } from "../../lib/assets";

/** Great Place To Work Certified display window: June 1, 2026 through June 30, 2027. */
const GPTW_START_MS = Date.UTC(2026, 5, 1, 0, 0, 0);
const GPTW_END_MS = Date.UTC(2027, 5, 30, 23, 59, 59, 999);

function isWithinGptwWindow(timestamp: number = Date.now()): boolean {
  return timestamp >= GPTW_START_MS && timestamp <= GPTW_END_MS;
}

function getSubUrl(catHref: string, subTitle: string): string {
  const match = SUB_SERVICES_DATA.find(
    (s) => s.title.toLowerCase() === subTitle.toLowerCase(),
  );
  if (match) {
    return `/services/${match.categorySlug}/${match.slug}`;
  }
  const fallbackSlug = subTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const catSlug = catHref.split("/").pop() || "sap";
  return `/services/${catSlug}/${fallbackSlug}`;
}

export const SHOW_INSIGHTS_MENU = false;

type NavLinkItem = {
  label: string;
  href: string;
  dropdown?: "services" | "who-we-are";
};

const ALL_NAV_LINKS: NavLinkItem[] = [
  { label: "Services", href: "/services", dropdown: "services" },
  { label: "Who We Are", href: "/about", dropdown: "who-we-are" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

const NAV_LINKS = ALL_NAV_LINKS;

export type ProductItem = {
  name: string;
  desc: string;
  href: string;
  img?: string;
  icon: any;
  gradient: string;
};

export const PRODUCTS: ProductItem[] = [
  {
    name: "Suraksha",
    desc: "Field Safety Platform",
    href: "/products/suraksha",
    icon: ShieldCheck,
    gradient: "from-teal-500 to-cyan-600",
  },
  {
    name: "iFMS",
    desc: "Intelligent Field Management",
    href: "/products/ifms",
    icon: Truck,
    gradient: "from-amber-600 to-orange-700",
  },
  {
    name: "WOMS",
    desc: "Work Order Management System",
    href: "/products/woms",
    icon: Wrench,
    gradient: "from-blue-600 to-indigo-700",
  },
  {
    name: "QMS",
    desc: "Quality Management System",
    href: "/products/qms",
    icon: Layers,
    gradient: "from-fuchsia-500 to-violet-600",
  },
  {
    name: "Vanijya",
    desc: "Commercial Billing & Retail",
    href: "/products/vanijya",
    icon: ShoppingBag,
    gradient: "from-indigo-500 to-blue-600",
  },
  {
    name: "CWMS",
    desc: "Contractor Workforce Management",
    href: "/products/cwms",
    icon: Boxes,
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    name: "Inplant Logistics",
    desc: "Material & Fleet Flow",
    href: "/products/inplant-logistics",
    icon: Truck,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    name: "Tyre Health",
    desc: "Fleet Lifecycle Tracking",
    href: "/products/tyre-health",
    icon: Activity,
    gradient: "from-blue-500 to-indigo-600",
  },
];

export const PRODUCT_HUBS = [
  {
    name: "Industrial Solutions",
    desc: "QMS, WOMS, Logistics & Safety",
    href: "/products/industrial-solutions",
    icon: Factory,
  },
  {
    name: "CX Solutions",
    desc: "iFMS, Vanijya, Loyalty & Sales",
    href: "/products/cx-solutions",
    icon: ShoppingBag,
  },
  {
    name: "People Solutions",
    desc: "Workforce, Attendance & Appraisals",
    href: "/products/people-solutions",
    icon: Users,
  },
  {
    name: "Office Digitization",
    desc: "Approvals, Treasury, AI & EDMS",
    href: "/products/office-digitization",
    icon: Brain,
  },
];

type MegaSubItem = {
  title: string;
  href: string;
  slug?: string;
  desc?: string;
};

type MegaPracticeItem = {
  id: string;
  name: string;
  eyebrow: string;
  headline: string;
  narrative: string;
  hubHref: string;
  hubCta: string;
  categoryMap?: string[];
  subItems?: MegaSubItem[];
  credentials: string[];
};

const MEGA_PRACTICES: MegaPracticeItem[] = [
  {
    id: "sap",
    name: "SAP Enterprise Solutions",
    eyebrow: "Enterprise ERP & Advisory",
    headline: "Modernizing Core Enterprise Operations",
    narrative:
      "Engineering clean-core S/4HANA transitions, SLA-backed 24/7 AMS governance, and seamless SAP cloud integrations backed by Gainwell's 80-year industrial pedigree.",
    hubHref: "/services/sap",
    hubCta: "Explore SAP Practice Overview",
    categoryMap: ["SAP"],
    credentials: ["Gainwell Lineage", "SAP Certified", "Activate Methodology"],
  },
  {
    id: "zoho",
    name: "Zoho Enterprise Automation",
    eyebrow: "Cloud Suite & Low-Code",
    headline: "Unified Enterprise Process Automation",
    narrative:
      "Architecting end-to-end CRM workflows, custom Creator low-code portals, and multi-entity financial management for growing enterprises.",
    hubHref: "/services/zoho",
    hubCta: "Explore Zoho Practice Overview",
    categoryMap: ["Zoho"],
    credentials: ["Advanced Partner", "Low-Code Apps", "Multi-Entity Finance"],
  },
  {
    id: "it-infrastructure",
    name: "IT Infrastructure & Security",
    eyebrow: "Mission-Critical Systems",
    headline: "Zero-Trust Infrastructure & Observability",
    narrative:
      "Hardening network perimeters, conducting compliance security audits, and managing 24/7 enterprise infrastructure monitoring with ManageEngine.",
    hubHref: "/services/it-infrastructure",
    hubCta: "Explore Infrastructure Overview",
    credentials: ["ISO 27001 Ready", "ManageEngine Ops", "SOC 2 Compliance"],
    subItems: [
      {
        title: "Network Security Implementation",
        href: "/services/it-infrastructure/network-security-implementation",
        slug: "network-security-implementation",
      },
      {
        title: "Enterprise IT & Security Audit",
        href: "/services/it-infrastructure/security-audits",
        slug: "security-audits",
      },
      {
        title: "ManageEngine Operations",
        href: "/services/manageengine",
        slug: "manageengine",
      },
    ],
  },
  {
    id: "software-development",
    name: "Custom Software & AI",
    eyebrow: "Digital Product Engineering",
    headline: "High-Performance Software Engineering",
    narrative:
      "Engineering purpose-built full-stack applications, intelligent agentic workflows, and predictive AI models tailored to high-scale enterprise operations.",
    hubHref: "/services/software-development",
    hubCta: "Explore Software Engineering",
    credentials: ["Applied AI", "Cloud Native", "React & Node"],
    subItems: [
      {
        title: "Custom AI Application Development",
        href: "/services/software-development/custom-ai-application-development",
        slug: "custom-ai-application-development",
      },
      {
        title: "Custom Software Engineering",
        href: "/services/software-development/custom-software-application-development",
        slug: "custom-software-application-development",
      },
    ],
  },
  {
    id: "products",
    name: "Products & Platforms",
    eyebrow: "Proprietary Enterprise IP",
    headline: "Field-Proven Industrial Platforms",
    narrative:
      "Field-tested software suites engineered to digitize shop floors, enforce job site safety, manage contractor workforce, and streamline heavy fleet logistics.",
    hubHref: "/products",
    hubCta: "Explore All Platforms",
    credentials: ["Industrial IoT", "Supply Chain", "Safety First"],
  },
];

const WHO_WE_ARE = [
  {
    name: "About Us",
    href: "/about",
    icon: Building2,
    desc: "Company overview & 80-year Gainwell lineage",
  },
  {
    name: "Our Clients",
    href: "/clients",
    icon: ShieldCheck,
    desc: "Enterprise leaders and OEMs that trust us",
  },
  {
    name: "Leadership & Team",
    href: "/team",
    icon: Users,
    desc: "Executive leadership & practice directors",
  },
  {
    name: "Culture & Values",
    href: "/culture",
    icon: Award,
    desc: "Workplace, Great Place To Work & values",
  },
  {
    name: "CSR & Community",
    href: "/csr",
    icon: Leaf,
    desc: "Environmental and social governance initiatives",
  },
  {
    name: "Partners & Alliances",
    href: "/partners",
    icon: Briefcase,
    desc: "Global enterprise technology alliances",
  },
];

function getPracticeIdFromPath(pathname: string): string {
  // 1. Custom Software & AI
  if (
    pathname === "/services/software-development" ||
    pathname.startsWith("/services/software-development/") ||
    pathname.includes("custom-software") ||
    pathname.includes("custom-ai") ||
    pathname.includes("software-development")
  ) {
    return "software-development";
  }

  // 2. IT Infrastructure & Security
  if (
    pathname === "/services/it-infrastructure" ||
    pathname.startsWith("/services/it-infrastructure/") ||
    pathname.startsWith("/services/manageengine") ||
    pathname.startsWith("/services/manage-engine") ||
    pathname.includes("network-security") ||
    pathname.includes("security-audit") ||
    pathname.includes("it-system-audit") ||
    pathname.includes("it-infrastructure-services")
  ) {
    return "it-infrastructure";
  }

  // 3. Zoho Enterprise Automation
  if (
    pathname === "/services/zoho" ||
    pathname.startsWith("/services/zoho/") ||
    pathname.includes("zoho-")
  ) {
    return "zoho";
  }

  // 4. Products & Platforms
  if (
    pathname === "/products" ||
    pathname.startsWith("/products/")
  ) {
    return "products";
  }

  // 5. SAP Enterprise Solutions
  if (
    pathname === "/services/sap" ||
    pathname.startsWith("/services/sap/") ||
    pathname.includes("sap-") ||
    pathname.includes("audit-comply")
  ) {
    return "sap";
  }

  // 6. Generic lookup against MEGA_PRACTICES
  for (const practice of MEGA_PRACTICES) {
    if (practice.hubHref && (pathname === practice.hubHref || pathname.startsWith(practice.hubHref + "/"))) {
      return practice.id;
    }
    if (practice.subItems?.some((sub) => sub.href === pathname || pathname.startsWith(sub.href))) {
      return practice.id;
    }
  }

  return "sap";
}

function isNavLinkActive(pathname: string, link: (typeof NAV_LINKS)[number]): boolean {
  if (link.dropdown === "services") {
    return (
      pathname.startsWith("/services") ||
      pathname.startsWith("/products") ||
      pathname.startsWith("/industries")
    );
  }
  if (link.dropdown === "who-we-are") {
    return WHO_WE_ARE.some(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
    );
  }
  return pathname === link.href || pathname.startsWith(`${link.href}/`);
}

export function Nav() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [selectedPracticeId, setSelectedPracticeId] = useState<string>(() =>
    getPracticeIdFromPath(location.pathname),
  );
  const [showGptwBadge, setShowGptwBadge] = useState(() => isWithinGptwWindow());
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (dropdown: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (dropdown === "services") {
      setSelectedPracticeId(getPracticeIdFromPath(location.pathname));
    }
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
      setSelectedPracticeId(getPracticeIdFromPath(location.pathname));
    }, 200);
  };

  // Close menus automatically upon route navigation and sync active practice
  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
    setSelectedPracticeId(getPracticeIdFromPath(location.pathname));
  }, [location.pathname]);

  // Re-evaluate certification display window on mount
  useEffect(() => {
    setShowGptwBadge(isWithinGptwWindow());
  }, []);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const activePractice =
    MEGA_PRACTICES.find((p) => p.id === selectedPracticeId) || MEGA_PRACTICES[0];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-background/95 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? "border-b border-border shadow-xs"
            : "border-b border-border/80 shadow-2xs"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 transition-[height] duration-300 ${
            scrolled ? "h-14 lg:h-16" : "h-16 lg:h-[72px]"
          }`}
        >
          {/* Logo on Left */}
          <Link
            to="/"
            className="flex items-center text-foreground shrink-0"
            aria-label="Acceleron Solutions Home"
            onClick={() => {
              setOpen(false);
              setActiveDropdown(null);
            }}
          >
            <img
              src={getAssetUrl("/logo.png")}
              alt="Acceleron Solutions"
              className="h-10 sm:h-11 lg:h-12 w-auto object-contain dark:brightness-0 dark:invert opacity-95 transition-opacity hover:opacity-100"
            />
          </Link>

          {/* Desktop Navigation Links — TCS Minimalist Architecture */}
          <nav
            className="hidden items-center gap-1.5 xl:gap-2.5 lg:flex"
            role="navigation"
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((l) => {
              const active = isNavLinkActive(location.pathname, l);
              const isOpen = Boolean(l.dropdown && activeDropdown === l.dropdown);

              return (
                <div
                  key={l.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (l.dropdown) {
                      handleMouseEnter(l.dropdown);
                    } else {
                      if (timeoutRef.current) clearTimeout(timeoutRef.current);
                      setActiveDropdown(null);
                    }
                  }}
                  onMouseLeave={l.dropdown ? handleMouseLeave : undefined}
                >
                  {l.dropdown ? (
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      onClick={() => {
                        if (!isOpen && l.dropdown === "services") {
                          setSelectedPracticeId(getPracticeIdFromPath(location.pathname));
                        }
                        setActiveDropdown(isOpen ? null : (l.dropdown ?? null));
                      }}
                      className={`relative flex items-center gap-1.5 px-4 py-1.5 text-sm transition-all cursor-pointer rounded-full outline-hidden focus:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground/40 ${
                        isOpen
                          ? "border border-foreground/30 dark:border-white/40 text-foreground font-semibold bg-foreground/5 dark:bg-white/5"
                          : active
                          ? "border border-transparent text-brand-red font-semibold hover:text-brand-red-dark"
                          : "border border-transparent text-foreground/80 hover:text-foreground font-medium"
                      }`}
                    >
                      <span>{l.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-foreground" : "opacity-60"
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      to={l.href as any}
                      onClick={() => setActiveDropdown(null)}
                      className={`flex items-center px-4 py-1.5 text-sm transition-all rounded-full border border-transparent outline-hidden focus:outline-hidden focus-visible:ring-1 focus-visible:ring-foreground/40 ${
                        active
                          ? "text-brand-red font-semibold hover:text-brand-red-dark"
                          : "text-foreground/80 hover:text-foreground font-medium"
                      }`}
                    >
                      <span>{l.label}</span>
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions — Desktop */}
          <div className="hidden lg:flex h-full items-center gap-3.5 shrink-0 self-stretch">
            <ThemeToggle />
            {showGptwBadge && (
              <>
                <span className="h-5 w-px bg-border/70" aria-hidden="true" />
                <Link
                  to="/culture"
                  aria-label="Great Place To Work Certified — Jun 2026 to Jun 2027 India"
                  className="flex h-full items-center justify-center shrink-0 self-stretch py-0 transition-opacity hover:opacity-90"
                >
                  <img
                    src={getAssetUrl("/batch.png")}
                    alt="Great Place To Work Certified"
                    className="h-full w-auto object-contain block py-0"
                  />
                </Link>
              </>
            )}
            <Link
              to="/contact"
              hash="form"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-dark px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors shrink-0"
            >
              <span>Get in touch</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Right Actions */}
          <div className="flex h-full items-center gap-2 lg:hidden self-stretch">
            {showGptwBadge && (
              <Link
                to="/culture"
                onClick={() => setOpen(false)}
                aria-label="Great Place To Work Certified"
                className="flex h-full items-center justify-center shrink-0 self-stretch py-0"
              >
                <img
                  src={getAssetUrl("/batch.png")}
                  alt="Great Place To Work Certified"
                  className="h-full w-auto object-contain block py-0"
                />
              </Link>
            )}
            <button
              type="button"
              className="text-foreground p-2 rounded-md hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label="Toggle mobile menu"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* ═══════════════════ TCS-STYLE ARCHITECTURAL FULL-WIDTH MEGA DRAWER ═══════════════════ */}
      <AnimatePresence>
        {activeDropdown === "services" && (
          <>
            {/* Backdrop Scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setActiveDropdown(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-2xs z-30 hidden lg:block"
            />

            {/* Mega Menu Drawer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
              }}
              onMouseLeave={handleMouseLeave}
              className={`fixed inset-x-0 ${
                scrolled ? "top-14 lg:top-16" : "top-16 lg:top-[72px]"
              } w-full z-40 bg-background/98 backdrop-blur-xl border-b border-border shadow-2xl hidden lg:block`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 lg:py-10">
                <div className="grid grid-cols-12 gap-8 lg:gap-10 items-start">
                  {/* Column 1: Dynamic Thought Leadership & Lineage (3 cols = 25%) */}
                  <div className="col-span-3 space-y-4 border-r border-border pr-6">
                    <div className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-brand-red">
                      {activePractice.eyebrow}
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-foreground leading-snug">
                      {activePractice.headline}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {activePractice.narrative}
                    </p>
                    <div className="pt-1">
                      <Link
                        to={activePractice.hubHref as any}
                        onClick={() => setActiveDropdown(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark transition-colors group"
                      >
                        <span>{activePractice.hubCta}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                    <div className="pt-3 border-t border-border/60 flex flex-wrap gap-2 text-[10px] uppercase font-mono tracking-wider text-muted-foreground/75">
                      {activePractice.credentials.map((cred, idx) => (
                        <span key={cred} className="flex items-center gap-2">
                          {idx > 0 && <span>•</span>}
                          <span>{cred}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Disciplines List (3 cols = 25%) */}
                  <div className="col-span-3 space-y-1.5 border-r border-border pr-6">
                    <div className="text-[10px] font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3 px-2">
                      Core Disciplines
                    </div>
                    {MEGA_PRACTICES.map((p) => {
                      const isSelected = selectedPracticeId === p.id;
                      return (
                        <Link
                          key={p.id}
                          to={p.hubHref as any}
                          onClick={() => setActiveDropdown(null)}
                          onMouseEnter={() => setSelectedPracticeId(p.id)}
                          className={`group flex items-center justify-between w-full rounded-md px-3.5 py-2.5 transition-all text-left ${
                            isSelected
                              ? "bg-muted font-semibold text-brand-red shadow-2xs"
                              : "text-foreground/80 hover:bg-muted/60 hover:text-foreground"
                          }`}
                        >
                          <span className="text-[13px] font-medium leading-snug">
                            {p.name}
                          </span>
                          <ChevronRight
                            className={`h-4 w-4 transition-all ${
                              isSelected
                                ? "text-brand-red opacity-100 translate-x-0"
                                : "opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 text-muted-foreground"
                            }`}
                          />
                        </Link>
                      );
                    })}
                  </div>

                  {/* Column 3: Capabilities & Sub-Services (6 cols = 50%) */}
                  <div className="col-span-6 pl-4">
                    {selectedPracticeId === "products" ? (
                      <>
                        <div className="flex items-center justify-between pb-2 mb-3 border-b border-border/70">
                          <Link
                            to="/products"
                            onClick={() => setActiveDropdown(null)}
                            className="text-xs font-semibold uppercase tracking-wider text-brand-red hover:text-brand-red-dark transition-colors flex items-center gap-1.5"
                          >
                            <span>Proprietary Platforms</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                          <Link
                            to="/products"
                            onClick={() => setActiveDropdown(null)}
                            className="text-[11px] font-medium text-muted-foreground hover:text-foreground"
                          >
                            View All Platforms →
                          </Link>
                        </div>

                        {/* 4 Solution Hubs */}
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          {PRODUCT_HUBS.map((hub) => (
                            <Link
                              key={hub.name}
                              to={hub.href as any}
                              onClick={() => setActiveDropdown(null)}
                              className="rounded-md border border-border/70 bg-card hover:border-slate-400 dark:hover:border-slate-600 p-2.5 transition-all block group"
                            >
                              <div className="text-xs font-semibold text-foreground group-hover:text-brand-red transition-colors">
                                {hub.name}
                              </div>
                              <div className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">
                                {hub.desc}
                              </div>
                            </Link>
                          ))}
                        </div>

                        {/* Featured Platforms Grid */}
                        <div className="pt-2 border-t border-border/60">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                            Featured Deployments
                          </div>
                          <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                            {PRODUCTS.slice(0, 6).map((prod) => (
                              <Link
                                key={prod.name}
                                to={prod.href as any}
                                onClick={() => setActiveDropdown(null)}
                                className="group flex items-center justify-between py-1 text-xs text-foreground/80 hover:text-brand-red transition-colors"
                              >
                                <span className="font-medium truncate">{prod.name}</span>
                                <span className="text-[10px] text-muted-foreground/70 truncate ml-2">
                                  {prod.desc}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      (() => {
                        const subServices: MegaSubItem[] = activePractice.subItems
                          ? activePractice.subItems
                          : activePractice.categoryMap
                          ? SUB_SERVICES_DATA.filter((sub) =>
                              activePractice.categoryMap!.includes(sub.category),
                            ).map((sub) => ({
                              title: sub.title,
                              href: getSubUrl(activePractice.hubHref, sub.title),
                              slug: sub.slug,
                              desc: sub.desc,
                            }))
                          : [];

                        return (
                          <>
                            <div className="flex items-center justify-between pb-2 mb-3 border-b border-border/70">
                              <Link
                                to={activePractice.hubHref as any}
                                onClick={() => setActiveDropdown(null)}
                                className="text-xs font-semibold uppercase tracking-wider text-brand-red hover:text-brand-red-dark transition-colors flex items-center gap-1.5"
                              >
                                <span>{activePractice.name} Offerings</span>
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                              <Link
                                to={activePractice.hubHref as any}
                                onClick={() => setActiveDropdown(null)}
                                className="text-[11px] font-medium text-muted-foreground hover:text-foreground"
                              >
                                View Practice Hub →
                              </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-x-5 gap-y-1">
                              {subServices.map((sub) => {
                                const subUrl = sub.href;
                                const isSubActive = location.pathname === subUrl;
                                return (
                                  <Link
                                    key={sub.slug || sub.title}
                                    to={subUrl as any}
                                    onClick={() => setActiveDropdown(null)}
                                    className={`group flex items-center justify-between rounded-md px-3 py-2 text-xs sm:text-[13px] transition-colors ${
                                      isSubActive
                                        ? "text-brand-red font-semibold bg-muted"
                                        : "text-foreground/80 hover:text-brand-red hover:bg-muted/50"
                                    }`}
                                  >
                                    <span className="truncate pr-2">{sub.title}</span>
                                    <ArrowRight
                                      className={`h-3 w-3 transition-transform text-brand-red shrink-0 ${
                                        isSubActive
                                          ? "opacity-100"
                                          : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                                      }`}
                                    />
                                  </Link>
                                );
                              })}
                            </div>
                          </>
                        );
                      })()
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}

        {/* ═══════════════════ WHO WE ARE ARCHITECTURAL FULL-WIDTH MEGA DRAWER ═══════════════════ */}
        {activeDropdown === "who-we-are" && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setActiveDropdown(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-2xs z-30 hidden lg:block"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
              }}
              onMouseLeave={handleMouseLeave}
              className={`fixed inset-x-0 ${
                scrolled ? "top-14 lg:top-16" : "top-16 lg:top-[72px]"
              } w-full z-40 bg-background/98 backdrop-blur-xl border-b border-border shadow-2xl hidden lg:block`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 lg:py-10">
                <div className="grid grid-cols-12 gap-8 lg:gap-10 items-start">
                  {/* Left Column: Organization & Heritage (4 cols) */}
                  <div className="col-span-4 space-y-4 border-r border-border pr-8">
                    <div className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-brand-red">
                      About Acceleron
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-foreground leading-snug">
                      Built on Legacy. Driven by Innovation.
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Acceleron Solutions is the enterprise technology arm of the Gainwell Group, engineering high-impact digital transformation through SAP, Zoho, predictive AI, and cloud architectures.
                    </p>
                    <div className="pt-1">
                      <Link
                        to="/about"
                        onClick={() => setActiveDropdown(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-red-dark transition-colors group"
                      >
                        <span>Learn About Our Heritage</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                    <div className="pt-3 border-t border-border/60 flex flex-wrap gap-2 text-[10px] uppercase font-mono tracking-wider text-muted-foreground/75">
                      <span>Gainwell Lineage</span>
                      <span>•</span>
                      <span>80+ Years Pedigree</span>
                      <span>•</span>
                      <span>Certified GPTW</span>
                    </div>
                  </div>

                  {/* Right Column: 6 Structured Navigation Cards (8 cols) */}
                  <div className="col-span-8 grid grid-cols-2 gap-3 pl-2">
                    {WHO_WE_ARE.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href as any}
                        onClick={() => setActiveDropdown(null)}
                        className="group flex items-start gap-3 rounded-lg border border-border/70 bg-card hover:border-slate-400 dark:hover:border-slate-600 p-3.5 transition-all shadow-xs"
                      >
                        <div className="h-8 w-8 rounded-md bg-muted text-brand-red flex items-center justify-center shrink-0 group-hover:bg-brand-red group-hover:text-white transition-colors">
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-foreground group-hover:text-brand-red transition-colors">
                            <span>{item.name}</span>
                            <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-brand-red shrink-0" />
                          </div>
                          <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ═══════════════════ MOBILE SLIDE-OUT MENU ═══════════════════ */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden fixed inset-x-0 top-16 bg-background border-b border-border shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto z-40"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-2">
              {NAV_LINKS.map((l) => (
                <div key={l.label}>
                  {l.dropdown === "services" ? (
                    <>
                      <button
                        onClick={() =>
                          setMobileExpanded(
                            mobileExpanded === "services" ? null : "services",
                          )
                        }
                        className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors cursor-pointer"
                        aria-expanded={mobileExpanded === "services"}
                      >
                        <span className="flex items-center gap-2">
                          <Layers className="h-4 w-4 text-brand-red" />
                          {l.label}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            mobileExpanded === "services" ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === "services" && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden pl-4 pr-2 py-2 space-y-3 border-l border-border/80 ml-3"
                          >
                            <Link
                              to="/services"
                              onClick={() => setOpen(false)}
                              className="text-xs font-semibold text-brand-red hover:underline block"
                            >
                              Explore All Practices Hub →
                            </Link>
                            {MEGA_PRACTICES.map((p) => (
                              <div key={p.id} className="space-y-1">
                                <Link
                                  to={p.hubHref as any}
                                  onClick={() => setOpen(false)}
                                  className="text-xs font-bold text-foreground block hover:text-brand-red"
                                >
                                  {p.name}
                                </Link>
                              </div>
                            ))}
                            <div className="pt-1">
                              <Link
                                to="/products"
                                onClick={() => setOpen(false)}
                                className="text-xs font-bold text-brand-red block"
                              >
                                Products &amp; Platforms →
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : l.dropdown === "who-we-are" ? (
                    <>
                      <button
                        onClick={() =>
                          setMobileExpanded(
                            mobileExpanded === "who-we-are" ? null : "who-we-are",
                          )
                        }
                        className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors cursor-pointer"
                        aria-expanded={mobileExpanded === "who-we-are"}
                      >
                        <span className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-brand-red" />
                          {l.label}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            mobileExpanded === "who-we-are" ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === "who-we-are" && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden pl-4 pr-2 py-2 space-y-2 border-l border-border/80 ml-3"
                          >
                            {WHO_WE_ARE.map((item) => (
                              <Link
                                key={item.name}
                                to={item.href as any}
                                onClick={() => setOpen(false)}
                                className="text-xs font-medium text-foreground hover:text-brand-red block py-0.5"
                              >
                                {item.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={l.href as any}
                      onClick={() => setOpen(false)}
                      className="flex items-center rounded-md px-3 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
                    >
                      {l.label}
                    </Link>
                  )}
                </div>
              ))}

              <div className="pt-4 border-t border-border mt-2 space-y-3">
                <Link
                  to="/contact"
                  hash="form"
                  onClick={() => setOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-red hover:bg-brand-red-dark px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors"
                >
                  <span>Get in touch</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

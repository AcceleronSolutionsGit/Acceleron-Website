import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Compass,
  CheckCircle2,
  ArrowRight,
  Linkedin,
  Building2,
  Cpu,
  Layers,
  Lock,
  Calendar,
  Briefcase,
} from "lucide-react";
import { PageHero } from "../components/ui/PageHero";
import { Reveal } from "../components/ui/Animations";
import { TEAM_MEMBERS, type TeamMember } from "../data/teamData";
import { getAssetUrl } from "../lib/assets";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Leadership & Team — Acceleron Solutions" },
      {
        name: "description",
        content:
          "Our leadership guides Acceleron with a unified vision: pioneering cutting-edge enterprise software, fostering a culture of continuous growth, and maintaining the highest standards of professional integrity.",
      },
    ],
  }),
  component: TeamPage,
});

const LEADERSHIP_METRICS = [
  {
    value: "35+",
    label: "Years Executive Pedigree",
    desc: "Average industrial, government & technology governance tenure",
  },
  {
    value: "250+",
    label: "Certified Solution Engineers",
    desc: "Cross-functional architects, developers & enterprise consultants",
  },
  {
    value: "100%",
    label: "In-House IP & Governance",
    desc: "Strict adherence to ISO 27001, clean-core ERP & enterprise security",
  },
  {
    value: "4",
    label: "Global Delivery Centers",
    desc: "Kolkata HQ, Delhi NCR Hub, Greater Noida, and APAC delivery network",
  },
];

const LEADERSHIP_PILLARS = [
  {
    title: "Pioneering Cutting-Edge Solutions",
    subtitle: "Enterprise Innovation",
    desc: "Spearheading modern SAP S/4HANA migrations, Applied AI cognitive systems, and proprietary industrial platforms engineered for scale across complex operations.",
    icon: Sparkles,
  },
  {
    title: "Culture of Continuous Growth",
    subtitle: "Engineering Excellence",
    desc: "Nurturing an innovation-first mindset where multidisciplinary talent experiments boldly, earns certifications, and expands their technical leadership.",
    icon: Compass,
  },
  {
    title: "Highest Standards of Integrity",
    subtitle: "Governance & Trust",
    desc: "Unwavering commitment to enterprise governance, data privacy, and trusted partnerships across heavy engineering, government, and commercial sectors.",
    icon: ShieldCheck,
  },
];

const PRACTICE_COES = [
  {
    icon: Building2,
    name: "SAP Enterprise Practice",
    focus: "S/4HANA Cloud, Clean-Core Migration, RISE, BTP & 24/7 Managed AMS",
    desc: "Over 80 years of Gainwell industrial lineage applied to mission-critical ERP implementations.",
  },
  {
    icon: Layers,
    name: "Zoho Enterprise Automation",
    focus: "Zoho One, Creator, CRM Plus, Books & Custom API Middleware",
    desc: "Streamlining end-to-end departmental workflows with turnkey enterprise automation.",
  },
  {
    icon: Lock,
    name: "IT Infrastructure & Security",
    focus: "Hybrid Cloud, Disaster Recovery, 24/7 NOC/SOC & ISO Compliance",
    desc: "Hardened perimeter protection, enterprise zero-trust networking, and uptime governance.",
  },
  {
    icon: Cpu,
    name: "Custom Software & Applied AI",
    focus: "Full-Stack Microservices, LLM Workflows, Predictive Vision & IoT",
    desc: "Bespoke industrial platforms purpose-built for heavy asset operations and telemetry.",
  },
];

export function TeamPage() {
  // Sort team members logically for executive presentation
  const sortedMembers = [...TEAM_MEMBERS].sort((a, b) => {
    // Priority ordering: Chairman (1) -> Vice Chairperson (2) -> CEO (3) -> Directors (4.5, 4)
    const priority: Record<string, number> = {
      "1": 1,
      "2": 2,
      "3": 3,
      "4.5": 4,
      "4": 5,
    };
    return (priority[a.id] || 99) - (priority[b.id] || 99);
  });

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      {/* SECTION 1: HERO (TCS-Style Fixed Curtain Reveal) */}
      <PageHero
        badge="WHO WE ARE • EXECUTIVE LEADERSHIP"
        title="Leadership & Engineering Direction"
        subtitle="Guided by seasoned industrialists, executive directors, and veteran enterprise architects pioneering modern enterprise software, cloud scalability, and applied AI."
        breadcrumbs={[
          { label: "Who We Are", href: "/about" },
          { label: "Leadership & Team" },
        ]}
        image={getAssetUrl(
          "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=75&w=1200&auto=format&fit=crop"
        )}
        ctaText="Meet the Leadership"
        ctaHref="#leadership"
        secondaryCtaText="Explore Careers"
        secondaryCtaHref="/careers"
      />

      {/* BODY CURTAIN WRAPPER */}
      <div className="relative z-10 bg-background w-full">
        {/* SECTION 2: EXECUTIVE TRUST STRIP (Key Metrics) */}
        <section className="border-b border-border/60 bg-muted/20 py-10 sm:py-12">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
              {LEADERSHIP_METRICS.map((metric, idx) => (
                <Reveal key={metric.label} delay={idx * 0.05}>
                  <div className="flex flex-col">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-red tracking-tight">
                      {metric.value}
                    </span>
                    <span className="text-sm font-bold text-foreground mt-1">
                      {metric.label}
                    </span>
                    <span className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {metric.desc}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: DRIVING EXCELLENCE THROUGH EXPERIENCE */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 py-16 sm:py-24 border-b border-border/60">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-red mb-3">
                Driving Excellence Through Experience
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
                Visionary Thinking, Decades of Industrial Expertise
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                At Acceleron, our strength lies in our people. Our leadership team brings decades of industry expertise, visionary thinking, and an unwavering commitment to driving innovation and delivering exceptional value for our clients.
              </p>
            </div>
          </Reveal>

          {/* 3 CORE LEADERSHIP PILLARS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {LEADERSHIP_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.1}>
                <div className="rounded-md border border-border/80 bg-card p-6 sm:p-8 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-xs">
                  <div>
                    <div className="h-11 w-11 rounded-md bg-brand-red/10 text-brand-red flex items-center justify-center mb-6">
                      <pillar.icon className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-red block mb-1">
                      {pillar.subtitle}
                    </span>
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-border/50 flex items-center justify-between text-xs font-semibold text-foreground">
                    <span className="text-brand-red">Executive Standard</span>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SECTION 4: LEADERSHIP DIRECTORY */}
        <section
          id="leadership"
          className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 py-16 sm:py-24 border-b border-border/60 bg-muted/20"
        >
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-red mb-3">
                  Executive Board & Direction
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                  The Minds Behind Acceleron
                </h2>
              </div>
              <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
                Combining deep operational heritage from the 80-year-old Gainwell Group with modern cloud architectures, enterprise ERP, and AI systems.
              </p>
            </div>
          </Reveal>

          {/* TEAM GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {sortedMembers.map((member, idx) => (
              <Reveal key={member.id} delay={0.08 * idx}>
                <div className="group relative flex flex-col h-full rounded-md border border-border/80 bg-card p-6 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-md transition-all duration-300">
                  {/* Portrait Container */}
                  <div className="w-full aspect-[4/5] rounded-md overflow-hidden mb-5 relative bg-muted/40 border border-slate-200 dark:border-slate-800">
                    <img
                      src={getAssetUrl(member.image)}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-black/70 text-white backdrop-blur-md border border-white/20">
                        {member.department === "Technology & AI Leads"
                          ? "Technology"
                          : "Executive"}
                      </span>
                    </div>
                  </div>

                  {/* Header Details */}
                  <div className="flex flex-col justify-between flex-grow">
                    <div>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-brand-red transition-colors leading-snug">
                        {member.name}
                      </h3>
                      <p className="text-brand-red font-bold text-xs mt-1 uppercase tracking-wider">
                        {member.role}
                      </p>

                      {/* Bio */}
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-3">
                        {member.bio}
                      </p>
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-4 mt-5 border-t border-border/50 flex items-center justify-between">
                      {member.linkedin ? (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} LinkedIn Profile`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-brand-red transition-colors"
                        >
                          <Linkedin className="h-3.5 w-3.5" />
                          <span>Executive Profile</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground">Acceleron Leadership</span>
                      )}

                      <span className="text-[11px] font-semibold text-muted-foreground/80">
                        Directorate
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SECTION 5: PRACTICE LEADERSHIP & CENTERS OF EXCELLENCE */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 py-16 sm:py-24 border-b border-border/60">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-red mb-3">
                Functional Delivery Centers
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
                Practice Centers of Excellence
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Backing our executive leadership is a multidisciplinary engineering organization comprising 250+ full-time solution architects, enterprise developers, and cloud governance experts.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRACTICE_COES.map((coe, idx) => (
              <Reveal key={coe.name} delay={idx * 0.08}>
                <div className="rounded-md border border-border/80 bg-card p-6 h-full flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-xs">
                  <div>
                    <div className="h-10 w-10 rounded-md bg-brand-red/10 text-brand-red flex items-center justify-center mb-5">
                      <coe.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-2">
                      {coe.name}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      {coe.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-border/50 text-[11px] font-semibold text-brand-red">
                    {coe.focus}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SECTION 6: EXECUTIVE STRATEGIC PARTNERSHIP PANEL (Tier-1 Standard) */}
        <section className="py-16 sm:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="rounded-lg border border-border bg-card p-8 sm:p-12 lg:p-16 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-red/20 bg-brand-red/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-red mb-3">
                      Collaborate With Leadership
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-tight mb-4">
                      Looking to Accelerate Your Enterprise Digital Roadmap?
                    </h2>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
                      Connect directly with our practice directors, enterprise architects, and technology leads to discuss your operational roadmap, ERP transitions, or applied AI deployment.
                    </p>
                    <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>Confidential Executive NDA</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>Dedicated Practice Director</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>Outcome-Driven Roadmap</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
                    <Link
                      to="/contact"
                      hash="form"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark text-white px-6 py-3.5 text-sm font-semibold shadow-sm transition-all"
                    >
                      <Calendar className="h-4 w-4" />
                      <span>Schedule Executive Briefing</span>
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                    <Link
                      to="/careers"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card hover:bg-muted/50 text-foreground px-6 py-3.5 text-sm font-semibold transition-colors"
                    >
                      <Briefcase className="h-4 w-4" />
                      <span>Join Our Engineering Team</span>
                      <ArrowUpRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </main>
  );
}

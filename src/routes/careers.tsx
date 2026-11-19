import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Briefcase,
  Users,
  Upload,
  Send,
  MapPin,
  Sparkles,
  Clock,
  FileText,
  Check,
  Lightbulb,
  GraduationCap,
  HeartHandshake,
  Mail,
  ArrowRight,
  ShieldCheck,
  Building2,
  ChevronDown,
  CheckCircle2,
  Search,
  Filter,
  X,
  Phone,
  Award,
  Layers,
  ArrowUpRight,
} from "lucide-react";
import { Reveal } from "../components/ui/Animations";
import { PageHero } from "../components/ui/PageHero";
import { getAssetUrl } from "../lib/assets";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at Acceleron — Engineering Culture, Growth & Open Positions" },
      {
        name: "description",
        content:
          "Build mission-critical technology at scale. Explore engineering, consulting, and AI career opportunities at Acceleron Solutions, backed by Gainwell's 80-year industrial legacy.",
      },
    ],
  }),
  component: CareersPage,
});

interface JobOpening {
  id: string;
  title: string;
  department: string;
  disciplineKey: string;
  location: string;
  type: string;
  workModel: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
}

const DEPARTMENTS = [
  { label: "All Disciplines", key: "all" },
  { label: "Enterprise ERP (SAP)", key: "sap" },
  { label: "Cloud & Infrastructure", key: "cloud" },
  { label: "Proprietary IP & Products", key: "products" },
  { label: "Applied AI & AccelEdge Labs", key: "ai" },
  { label: "Zoho Cloud Practice", key: "zoho" },
];

const WHY_WORK_WITH_US = [
  {
    title: "Engineering-First Culture",
    desc: "Work on real-world industrial systems, clean-core ERP transitions, and generative AI pipelines with zero bureaucracy.",
    icon: Lightbulb,
    badge: "Mission-Critical Scale",
  },
  {
    title: "Continuous Upskilling",
    desc: "Company-sponsored certifications in SAP, AWS/Azure, AI/ML, and Zoho, paired with hands-on technical architecture mentorship.",
    icon: GraduationCap,
    badge: "Sponsored Credentials",
  },
  {
    title: "Close-Knit, High-Trust Team",
    desc: "A collaborative, meritocratic environment where engineers have direct agency and your architectural voice is genuinely valued.",
    icon: Users,
    badge: "High Autonomy",
  },
  {
    title: "Sustainable Work-Life Harmony",
    desc: "Flexible hybrid work arrangements, comprehensive family health coverage, and an institutional commitment to employee well-being.",
    icon: HeartHandshake,
    badge: "Great Place to Work®",
  },
];

const HIRING_STAGES = [
  {
    step: "01",
    title: "Application & Profile Review",
    desc: "Our technical recruiting team reviews your resume, GitHub/portfolio, and project track record within 48 business hours.",
  },
  {
    step: "02",
    title: "Technical Discovery Call",
    desc: "An in-depth 45-minute discussion with a senior engineer or practice lead focusing on architecture, system design, and practical problem-solving.",
  },
  {
    step: "03",
    title: "Domain & Client Scenario Session",
    desc: "Collaborate on a real-world enterprise problem statement, demonstrating your hands-on coding, debugging, or consulting methodology.",
  },
  {
    step: "04",
    title: "Leadership Alignment & Offer",
    desc: "Meet practice directors for a mutual culture fit discussion, comprehensive benefits review, and formal offer rollout.",
  },
];

const CURRENT_OPENINGS: JobOpening[] = [
  {
    id: "sap-consultant",
    title: "Senior SAP S/4HANA Functional Consultant",
    department: "Enterprise ERP Practice",
    disciplineKey: "sap",
    location: "Kolkata, India",
    type: "Full-Time",
    workModel: "Hybrid",
    experience: "5+ Years",
    description:
      "Drive large-scale SAP S/4HANA migrations, Greenfield implementations, and business process re-engineering for heavy engineering, capital goods, and discrete manufacturing clients.",
    responsibilities: [
      "Lead blueprinting workshops, functional specification design, and SAP module configuration (FICO / MM / SD / PP).",
      "Collaborate with ABAP developers and technical architects for custom WRICEF and Clean-Core extensions.",
      "Conduct user acceptance testing (UAT), cutover go-live management, and hypercare support.",
    ],
    requirements: [
      "5+ years of hands-on SAP ECC or S/4HANA implementation and rollout experience.",
      "Relevant SAP certifications and strong client-facing stakeholder management skills.",
      "Bachelor's degree in Computer Science, Engineering, or relevant quantitative discipline.",
    ],
    skills: ["SAP S/4HANA", "FICO / MM / SD", "Business Process Mapping", "UAT", "WRICEF"],
  },
  {
    id: "sap-abap-developer",
    title: "Senior SAP ABAP on HANA & BTP Developer",
    department: "Enterprise ERP Practice",
    disciplineKey: "sap",
    location: "Kolkata, India",
    type: "Full-Time",
    workModel: "Hybrid",
    experience: "4+ Years",
    description:
      "Design and implement clean-core extensions, RESTful Application Programming (RAP), and custom transactional software on SAP BTP and S/4HANA.",
    responsibilities: [
      "Develop Core Data Services (CDS) views, AMDP procedures, and OData services for modern SAP Fiori applications.",
      "Implement event-driven integrations utilizing SAP Event Mesh and Cloud Integration (CPI).",
      "Ensure code compliance with SAP Clean Core guidelines to facilitate friction-free cloud upgrades.",
    ],
    requirements: [
      "4+ years of advanced ABAP on HANA development experience, including RAP or CAP frameworks.",
      "Demonstrable expertise in OData, CDS Views, and BTP Extension Suite.",
      "Strong background in modular, test-driven enterprise software engineering.",
    ],
    skills: ["ABAP on HANA", "SAP RAP / CAP", "CDS Views", "OData", "SAP BTP"],
  },
  {
    id: "cloud-architect",
    title: "Enterprise Cloud & Solutions Architect",
    department: "Cloud & Infrastructure Practice",
    disciplineKey: "cloud",
    location: "Kolkata, India",
    type: "Full-Time",
    workModel: "Hybrid / Remote",
    experience: "6+ Years",
    description:
      "Architect and deploy secure, resilient multi-cloud foundations on AWS/Azure, zero-trust infrastructure, and hybrid cloud connectivity for enterprise industrial workloads.",
    responsibilities: [
      "Design containerized microservice architectures using Kubernetes, Terraform, and GitOps CI/CD pipelines.",
      "Ensure compliance with ISO 27001, SOC 2, and enterprise data sovereignty requirements.",
      "Evaluate emerging cloud-native and serverless paradigms to optimize system performance and cloud TCO.",
    ],
    requirements: [
      "AWS Certified Solutions Architect (Professional) or Microsoft Azure Solutions Architect Expert.",
      "Deep expertise in Terraform / OpenTofu, Kubernetes orchestration, and enterprise cloud networking.",
      "Experience with enterprise observability platforms (Datadog, Prometheus, Grafana).",
    ],
    skills: ["AWS", "Azure", "Kubernetes", "Terraform", "Zero-Trust", "GitOps"],
  },
  {
    id: "devops-sre",
    title: "Lead DevOps & SRE Engineer",
    department: "Cloud & Infrastructure Practice",
    disciplineKey: "cloud",
    location: "Kolkata, India",
    type: "Full-Time",
    workModel: "Hybrid",
    experience: "4+ Years",
    description:
      "Lead automated deployment infrastructure, continuous integration pipelines, and high-availability operations across enterprise cloud applications.",
    responsibilities: [
      "Maintain automated CI/CD pipelines across multi-tenant environments using GitHub Actions and GitLab CI.",
      "Implement automated incident response runbooks, SLA monitors, and error budget policies.",
      "Enforce infrastructure security scanning, vulnerability patching, and secret management.",
    ],
    requirements: [
      "4+ years of dedicated DevOps or Site Reliability Engineering experience.",
      "Strong scripting abilities in Bash, Python, or Go.",
      "Deep practical familiarity with Docker, Helm, Linux systems, and database clustering.",
    ],
    skills: ["CI/CD", "Docker", "Helm", "Linux", "SRE", "Python"],
  },
  {
    id: "full-stack-engineer",
    title: "Full Stack Product Engineer",
    department: "Proprietary IP & Products",
    disciplineKey: "products",
    location: "Kolkata / Remote",
    type: "Full-Time",
    workModel: "Hybrid / Remote",
    experience: "3+ Years",
    description:
      "Build high-throughput web and mobile applications powering Acceleron's proprietary IP suites (QMS, WOMS, Inplant Logistics, and Suraksha).",
    responsibilities: [
      "Develop responsive, accessible interfaces with React, TanStack, and Tailwind CSS.",
      "Build robust Node.js / Go backend microservices, REST / GraphQL APIs, and asynchronous queues.",
      "Work closely with UI/UX designers and product managers to deliver intuitive user workflows.",
    ],
    requirements: [
      "Proficiency in modern TypeScript, React, Node.js, and relational databases (PostgreSQL, MySQL).",
      "Experience with state management, caching (Redis), and asynchronous event streaming.",
      "Track record of shipping clean, testable, and maintainable production code.",
    ],
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "REST/GraphQL"],
  },
  {
    id: "ai-data-engineer",
    title: "Applied AI & Data Engineer",
    department: "Applied AI & AccelEdge Labs",
    disciplineKey: "ai",
    location: "Kolkata, India",
    type: "Full-Time",
    workModel: "Hybrid",
    experience: "3+ Years",
    description:
      "Develop generative AI agents, retrieval-augmented generation (RAG) pipelines, and intelligent document processing systems for enterprise digitization.",
    responsibilities: [
      "Implement cognitive IDP pipelines combining OCR with Large Language Models for automated document understanding.",
      "Build vector databases, embedding workflows, and semantic search indexes.",
      "Fine-tune and evaluate LLM safety, latency, and hallucination guardrails for enterprise deployments.",
    ],
    requirements: [
      "Strong Python programming skills and familiarity with LangChain, LlamaIndex, or native LLM APIs.",
      "Hands-on experience with vector stores (Milvus, Pinecone, pgvector, Chroma).",
      "Background in machine learning, statistics, or enterprise data engineering.",
    ],
    skills: ["Python", "Generative AI", "RAG", "Vector DBs", "OCR / IDP", "LLMs"],
  },
  {
    id: "zoho-consultant",
    title: "Zoho Enterprise Technical Consultant",
    department: "Zoho Cloud Practice",
    disciplineKey: "zoho",
    location: "Kolkata, India",
    type: "Full-Time",
    workModel: "Hybrid",
    experience: "3+ Years",
    description:
      "Implement and customize Zoho One, Zoho CRM, Zoho Creator, and Zoho Books integrations for enterprise clients seeking end-to-end operational automation.",
    responsibilities: [
      "Develop custom Deluge scripts, workflow automation rules, and secure webhook integrations.",
      "Integrate Zoho ecosystem with external ERPs (SAP, Oracle) and communication gateways.",
      "Configure role-based access control, custom dashboards, and executive KPI reporting.",
    ],
    requirements: [
      "Zoho Certified Consultant or demonstrable track record with complex Zoho One implementations.",
      "Proficient in Deluge, JavaScript, REST APIs, and relational data modeling.",
      "Excellent business process mapping and customer advisory capabilities.",
    ],
    skills: ["Zoho One", "Zoho CRM", "Deluge", "Zoho Creator", "ERP Integration"],
  },
];

function CareersPage() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedJobId, setExpandedJobId] = useState<string | null>("sap-consultant");
  const [selectedJob, setSelectedJob] = useState<string>(
    "Senior SAP S/4HANA Functional Consultant"
  );
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    linkedin: "",
    coverNote: "",
  });

  const formRef = useRef<HTMLDivElement>(null);
  const fullNameInputRef = useRef<HTMLInputElement>(null);

  const filteredJobs = useMemo(() => {
    return CURRENT_OPENINGS.filter((job) => {
      const matchesDept =
        selectedDepartment === "all" || job.disciplineKey === selectedDepartment;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.department.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query) ||
        job.skills.some((s) => s.toLowerCase().includes(query));

      return matchesDept && matchesSearch;
    });
  }, [selectedDepartment, searchQuery]);

  const handleApplyClick = (jobTitle: string) => {
    setSelectedJob(jobTitle);
    setIsSubmitted(false);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        fullNameInputRef.current?.focus();
      }, 500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <main className="relative min-h-screen bg-background">
      {/* SECTION 1: STATIONARY HERO */}
      <PageHero
        badge="GREAT PLACE TO WORK® CERTIFIED • CAREERS"
        title="Build Mission-Critical Technology at Scale"
        subtitle="Driven by people who care deeply about solving complex problems, Acceleron unites multidisciplinary engineers, architects, and industry experts shaping the next generation of enterprise software, cloud infrastructure, and industrial intelligence."
        breadcrumbs={[{ label: "Careers" }]}
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=75&w=1200&auto=format&fit=crop"
        ctaText="View Open Positions"
        ctaHref="#openings"
        secondaryCtaText="Life & Culture at Acceleron"
        secondaryCtaHref="/culture"
      />

      {/* CURTAIN REVEAL WRAPPER */}
      <div className="relative z-10 bg-background w-full">
        {/* INSTITUTIONAL PROOF POINTS STRIP */}
        <div className="border-b border-border bg-muted/30 py-6">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center shrink-0">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-foreground">
                    Great Place to Work®
                  </div>
                  <div className="text-[11px] text-muted-foreground">Certified 2026 - 2027 India</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center shrink-0">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-foreground">
                    80+ Years Heritage
                  </div>
                  <div className="text-[11px] text-muted-foreground">Gainwell Group Pedigree</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center shrink-0">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-foreground">
                    Enterprise Impact
                  </div>
                  <div className="text-[11px] text-muted-foreground">Mission-Critical Cloud &amp; ERP</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-foreground">
                    Agile &amp; Hybrid
                  </div>
                  <div className="text-[11px] text-muted-foreground">High-Autonomy Work Model</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: CULTURE & AMBITION NARRATIVE */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-24 border-b border-border">
          <div className="grid lg:grid-cols-12 gap-12 sm:gap-16 items-center">
            {/* Left Column: Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red">
                  Our Shared Ambition
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tight mt-3">
                  Shape Enterprise Transformation With A Close-Knit Team
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  At Acceleron, you work alongside a dedicated team of engineers, system architects, and problem solvers delivering mission-critical transformation. Whether engineering clean-core SAP S/4HANA workflows, architecting zero-trust cloud infrastructure, or deploying applied generative AI pipelines, you have the autonomy to experiment, lead, and make a measurable impact.
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="rounded-md border border-border bg-card p-4 shadow-xs">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-bold text-foreground">High Autonomy &amp; Agency</div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          Flat hierarchy with direct access to practice directors and architects.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-md border border-border bg-card p-4 shadow-xs">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-bold text-foreground">Real Industrial Problems</div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          Build software that powers heavy manufacturing plants, mines, and global supply chains.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="flex flex-wrap gap-4 pt-4">
                  <a
                    href="#openings"
                    className="btn btn-primary btn-md inline-flex items-center gap-2"
                  >
                    <span>Explore Open Positions</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link
                    to="/culture"
                    className="btn btn-outline btn-md inline-flex items-center gap-2"
                  >
                    <span>View Life &amp; Celebrations at Acceleron</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Experience Showcase Card */}
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="relative rounded-md overflow-hidden border border-border shadow-xs bg-card">
                  <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop"
                      alt="Team collaboration at Acceleron"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                    <div className="absolute top-4 right-4 bg-white/95 dark:bg-slate-900/90 backdrop-blur-md rounded-md p-2 shadow-xs border border-border">
                      <img
                        src={getAssetUrl("/batch.png")}
                        alt="Great Place To Work Certified"
                        className="h-10 w-auto object-contain"
                      />
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-red text-white px-2 py-0.5 rounded-sm inline-block mb-1.5">
                        Gainwell Group Heritage
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        Innovators, Thinkers &amp; Builders
                      </h3>
                      <p className="text-xs text-white/80 line-clamp-2 mt-1">
                        Operating at the intersection of 80-year industrial excellence and modern cloud technology.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs pb-3 border-b border-border">
                      <span className="text-muted-foreground">Primary Development Hub</span>
                      <span className="font-semibold text-foreground">STPI IT Park, Salt Lake, Kolkata</span>
                    </div>
                    <div className="flex items-center justify-between text-xs pb-3 border-b border-border">
                      <span className="text-muted-foreground">National Client Reach</span>
                      <span className="font-semibold text-foreground">Delhi NCR, Mumbai, Pan-India</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Talent Response SLA</span>
                      <span className="font-semibold text-brand-red">Reviewed within 48 hours</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SECTION 3: WHY WORK WITH US? */}
        <section className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-20 border-b border-border">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                Core Employee Value Proposition
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight tracking-tight">
                Why Build Your Career at Acceleron?
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
                We provide an environment where ambitious engineers, architects, and consultants solve meaningful challenges, expand their mastery, and thrive sustainably.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_WORK_WITH_US.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.08} className="h-full">
                <div className="rounded-md border border-border bg-card p-6 h-full flex flex-col justify-between shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center">
                        <pillar.icon className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground bg-muted px-2 py-0.5 rounded-sm border border-border">
                        {pillar.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-foreground mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="pt-5 mt-5 border-t border-border flex items-center gap-1.5 text-[11px] font-semibold text-brand-red uppercase tracking-wider">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Acceleron Value</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SECTION 4: INTERACTIVE OPEN POSITIONS WITH SEARCH & FILTER */}
        <section id="openings" className="container mx-auto px-4 sm:px-6 max-w-7xl py-16 sm:py-24 border-b border-border">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                  Career Opportunities
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tight">
                  Current Open Positions
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base mt-2">
                  Discover active positions across enterprise ERP consulting, proprietary products, cloud infrastructure, and applied AI labs.
                </p>
              </div>
              <a
                href="#how-to-apply"
                className="inline-flex items-center gap-2 text-xs font-semibold text-brand-red hover:underline transition-colors shrink-0"
              >
                <span>Don't see your role? Submit spontaneous CV</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          {/* SEARCH & FILTER BAR */}
          <div className="rounded-md border border-border bg-card p-4 sm:p-5 shadow-xs mb-8 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search Box */}
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by role title, skill, or keyword (e.g. S/4HANA, Kubernetes, Python, React)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-brand-red"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Counter Pill */}
              <div className="flex items-center justify-between sm:justify-end px-3 py-2 bg-muted rounded-md text-xs font-semibold text-foreground border border-border shrink-0">
                <span>{filteredJobs.length} {filteredJobs.length === 1 ? "Role Available" : "Roles Available"}</span>
              </div>
            </div>

            {/* Department Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider mr-1 hidden sm:inline-block">
                Practices:
              </span>
              {DEPARTMENTS.map((dept) => {
                const isActive = selectedDepartment === dept.key;
                return (
                  <button
                    key={dept.key}
                    onClick={() => setSelectedDepartment(dept.key)}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-sm transition-colors cursor-pointer ${
                      isActive
                        ? "bg-brand-red text-white"
                        : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80 border border-border"
                    }`}
                  >
                    {dept.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* JOBS LIST */}
          {filteredJobs.length === 0 ? (
            <div className="rounded-md border border-border bg-card p-12 text-center space-y-4">
              <div className="h-12 w-12 rounded-md bg-muted text-muted-foreground mx-auto flex items-center justify-center">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground">No matching positions found</h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                We couldn't find an open role matching "{searchQuery}". You can submit a spontaneous application and our talent team will review your profile.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedDepartment("all");
                  }}
                  className="btn btn-outline btn-sm mr-3"
                >
                  Clear Filters
                </button>
                <a href="#how-to-apply" className="btn btn-primary btn-sm">
                  Drop Your Resume
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredJobs.map((job, idx) => {
                const isExpanded = expandedJobId === job.id;
                return (
                  <Reveal key={job.id} delay={idx * 0.05}>
                    <div className="rounded-md border border-border bg-card p-6 sm:p-7 hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-xs">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-2.5 max-w-3xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-block px-2.5 py-0.5 rounded-sm text-[11px] font-semibold uppercase tracking-wider bg-brand-red/10 text-brand-red border border-brand-red/20">
                              {job.department}
                            </span>
                            <span className="inline-block px-2.5 py-0.5 rounded-sm text-[11px] font-semibold uppercase tracking-wider bg-muted text-muted-foreground border border-border">
                              {job.workModel}
                            </span>
                            <span className="inline-block px-2.5 py-0.5 rounded-sm text-[11px] font-semibold uppercase tracking-wider bg-muted text-muted-foreground border border-border">
                              {job.type}
                            </span>
                          </div>

                          <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                            {job.title}
                          </h3>

                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                            {job.description}
                          </p>

                          {/* Skill Tags */}
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            {job.skills.map((skill) => (
                              <span
                                key={skill}
                                className="text-[10px] font-mono font-medium text-foreground/80 bg-muted px-2 py-0.5 rounded-sm border border-border"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground font-semibold pt-1">
                            <span className="flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-brand-red" /> {job.location}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-brand-red" /> {job.experience}
                            </span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex sm:flex-col lg:flex-row items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => setExpandedJobId(isExpanded ? null : job.id)}
                            className="btn btn-outline btn-sm w-full sm:w-auto"
                          >
                            <span>{isExpanded ? "Hide Details" : "View Responsibilities"}</span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApplyClick(job.title)}
                            className="btn btn-primary btn-sm w-full sm:w-auto"
                          >
                            <span>Apply for Role</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* EXPANDABLE RESPONSIBILITIES & REQUIREMENTS */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden pt-6 mt-6 border-t border-border"
                          >
                            <div className="grid md:grid-cols-2 gap-8">
                              <div>
                                <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3 flex items-center gap-2">
                                  <Briefcase className="h-3.5 w-3.5 text-brand-red" /> Key Responsibilities
                                </h4>
                                <ul className="space-y-2">
                                  {job.responsibilities.map((resp, rIdx) => (
                                    <li
                                      key={rIdx}
                                      className="text-xs text-muted-foreground flex items-start gap-2.5 leading-relaxed"
                                    >
                                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
                                      <span>{resp}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3 flex items-center gap-2">
                                  <ShieldCheck className="h-3.5 w-3.5 text-brand-red" /> Qualifications &amp; Skills
                                </h4>
                                <ul className="space-y-2">
                                  {job.requirements.map((req, reqIdx) => (
                                    <li
                                      key={reqIdx}
                                      className="text-xs text-muted-foreground flex items-start gap-2.5 leading-relaxed"
                                    >
                                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
                                      <span>{req}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}
        </section>

        {/* SECTION 5: THE ACCELERON HIRING PROCESS */}
        <section className="bg-muted/30 border-b border-border py-16 sm:py-20">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                  Transparent Recruitment
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight tracking-tight">
                  Our Engineering Hiring Process
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base">
                  A structured, respectful 4-stage evaluation designed to understand your craft, your technical problem-solving depth, and mutual cultural alignment.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HIRING_STAGES.map((stage, sIdx) => (
                <Reveal key={stage.step} delay={sIdx * 0.08}>
                  <div className="rounded-md border border-border bg-card p-6 h-full shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-colors flex flex-col justify-between">
                    <div>
                      <div className="text-2xl font-black text-brand-red tracking-tight mb-3">
                        {stage.step}
                      </div>
                      <h3 className="text-base font-bold text-foreground mb-2">
                        {stage.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-border text-[11px] font-medium text-muted-foreground">
                      Stage {sIdx + 1} of 4
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: HOW TO APPLY & CANDIDATE SUBMISSION FORM */}
        <section
          id="how-to-apply"
          className="container mx-auto px-4 sm:px-6 max-w-5xl py-16 sm:py-20 border-b border-border"
        >
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-3">
                Application Pathways
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight tracking-tight">
                Submit Your Candidacy
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                Apply for an active opening or submit a spontaneous profile. You can also send your resume directly to our recruitment leads at{" "}
                <a
                  href="mailto:careers@acceleronsolutions.io"
                  className="font-semibold text-brand-red hover:underline"
                >
                  careers@acceleronsolutions.io
                </a>
                .
              </p>
            </div>
          </Reveal>

          {/* DIRECT TALENT EMAIL CARD */}
          <Reveal delay={0.08}>
            <div className="rounded-md border border-border bg-card p-6 sm:p-8 mb-10 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-md bg-muted text-brand-red flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                    Direct Talent Acquisition Desk
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    careers@acceleronsolutions.io
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Fast-track executive CVs, research inquiries, and spontaneous profiles.
                  </p>
                </div>
              </div>

              <a
                href="mailto:careers@acceleronsolutions.io?subject=Direct%20Career%20Application%20-%20Acceleron%20Solutions"
                className="btn btn-outline btn-md shrink-0 w-full md:w-auto inline-flex items-center gap-2"
              >
                <Send className="h-4 w-4" />
                <span>Email Resume Directly</span>
              </a>
            </div>
          </Reveal>

          {/* APPLICATION FORM */}
          <div ref={formRef} id="apply-form">
            <Reveal delay={0.12}>
              <div className="rounded-md border border-border bg-card p-6 sm:p-10 shadow-xs">
                <div className="mb-8">
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-red mb-1">
                    Direct Candidate Submission
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Online Application Portal
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Applying for: <span className="font-semibold text-foreground">{selectedJob}</span>
                  </p>
                </div>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-red text-white">
                      <Check className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">
                      Application Received Successfully!
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
                      Thank you for applying for{" "}
                      <span className="font-bold text-foreground">{selectedJob}</span>. Our technical talent team will review your profile and reach out within 48 business hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="btn btn-outline btn-md"
                    >
                      Submit Another Application
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                          Full Name *
                        </label>
                        <input
                          ref={fullNameInputRef}
                          type="text"
                          required
                          placeholder="e.g. Jane Doe"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          className="w-full rounded-md border border-input bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-red"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="jane.doe@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full rounded-md border border-input bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-red"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full rounded-md border border-input bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-red"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                          Total Relevant Experience
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 5 Years"
                          value={formData.experience}
                          onChange={(e) =>
                            setFormData({ ...formData, experience: e.target.value })
                          }
                          className="w-full rounded-md border border-input bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-red"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                          Applying For Position *
                        </label>
                        <select
                          value={selectedJob}
                          onChange={(e) => setSelectedJob(e.target.value)}
                          className="w-full rounded-md border border-input bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-red"
                        >
                          {CURRENT_OPENINGS.map((pos) => (
                            <option key={pos.id} value={pos.title}>
                              {pos.title} — {pos.department}
                            </option>
                          ))}
                          <option value="General Spontaneous Application">
                            General Spontaneous Application / Future Roles
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                          LinkedIn / GitHub / Portfolio URL
                        </label>
                        <input
                          type="url"
                          placeholder="https://linkedin.com/in/username"
                          value={formData.linkedin}
                          onChange={(e) =>
                            setFormData({ ...formData, linkedin: e.target.value })
                          }
                          className="w-full rounded-md border border-input bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-red"
                        />
                      </div>
                    </div>

                    {/* FILE UPLOAD BOX */}
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Upload Resume / CV (.pdf, .doc, .docx) *
                      </label>
                      <div className="relative rounded-md border-2 border-dashed border-border bg-muted/20 p-6 text-center hover:border-brand-red transition-colors">
                        <input
                          type="file"
                          required={!resumeFile}
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              setResumeFile(e.target.files[0]);
                            }
                          }}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <div className="h-10 w-10 rounded-md bg-muted text-brand-red flex items-center justify-center">
                            <Upload className="h-5 w-5" />
                          </div>
                          <div className="text-sm font-semibold text-foreground">
                            {resumeFile ? (
                              <span className="text-brand-red font-bold flex items-center gap-1.5">
                                <FileText className="h-4 w-4" /> {resumeFile.name}
                              </span>
                            ) : (
                              "Click to browse or drop your resume file here"
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            PDF, DOC, DOCX up to 10MB
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Brief Candidate Introduction / Cover Note
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tell us about your background, architecture experience, and what excites you about building the next chapter of enterprise technology with Acceleron..."
                        value={formData.coverNote}
                        onChange={(e) =>
                          setFormData({ ...formData, coverNote: e.target.value })
                        }
                        className="w-full rounded-md border border-input bg-background p-3 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-red"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full btn btn-primary btn-lg flex items-center justify-center gap-2"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Application to Talent Team</span>
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 7: EXECUTIVE TALENT ADVISORY (TCS STYLE) */}
        <section className="py-16 sm:py-20 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
            <Reveal>
              <div className="rounded-md border border-border bg-card p-8 sm:p-12 shadow-xs">
                <div className="inline-flex items-center gap-2 rounded-md border border-brand-red/20 bg-brand-red/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-red mb-4">
                  Talent &amp; Culture Advisory
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
                  Ready to Build the Future of Enterprise Software?
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed">
                  Whether you are a seasoned principal architect or an ambitious software engineer, we would love to connect and explore how our journeys align.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                  <a
                    href="#openings"
                    className="w-full sm:w-auto btn btn-primary btn-md inline-flex items-center justify-center gap-2"
                  >
                    <span>View All {CURRENT_OPENINGS.length} Positions</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link
                    to="/culture"
                    className="w-full sm:w-auto btn btn-outline btn-md inline-flex items-center justify-center gap-2"
                  >
                    <span>Explore Life &amp; Celebrations</span>
                  </Link>
                </div>

                <div className="pt-6 border-t border-border flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-brand-red" />
                    <a
                      href="mailto:careers@acceleronsolutions.io"
                      className="hover:text-foreground transition-colors font-medium"
                    >
                      careers@acceleronsolutions.io
                    </a>
                  </div>
                  <div className="hidden sm:block text-border">•</div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-brand-red" />
                    <a
                      href="tel:03335346222"
                      className="hover:text-foreground transition-colors font-medium"
                    >
                      033 3534 6222 / 033 6644 2000
                    </a>
                  </div>
                  <div className="hidden sm:block text-border">•</div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-brand-red" />
                    <span>Response within 48 business hours</span>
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

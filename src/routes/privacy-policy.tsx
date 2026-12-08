import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Lock, FileText, Mail, MapPin, ArrowRight } from "lucide-react";
import { PageHero } from "../components/ui/PageHero";
import { Reveal } from "../components/ui/Animations";
import { OFFICIAL_HQ } from "../constants/company";
import { buildStaticHead } from "../data/seoMetadata";

export const Route = createFileRoute("/privacy-policy")({
  head: () => buildStaticHead("/privacy-policy"),
  component: PrivacyPolicyPage,
});

const POLICY_SECTIONS = [
  {
    title: "1. Information We Collect",
    icon: FileText,
    paragraphs: [
      "When you interact with the Acceleron Solutions website — including submitting enquiry forms, downloading product brochures, applying for open career roles, or registering for webinars and events — we may collect personal and business contact details such as your full name, official email address, contact telephone number, company name, designation, and any message or resume you voluntarily provide.",
      "We also collect limited technical usage information automatically when you browse our website, such as browser type, device characteristics, referring URLs, pages viewed, and approximate geographic region via standard analytics instrumentation to improve website performance and usability.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    icon: ShieldCheck,
    paragraphs: [
      "Acceleron Solutions Pvt. Ltd. processes collected information strictly for legitimate business purposes, including responding to your consulting or product enquiries, delivering requested whitepapers or brochures, administering webinar and event registrations, evaluating job applications, and maintaining the security and reliability of our digital platforms.",
      "We do not sell, rent, or trade your personal information to unaffiliated third parties for marketing purposes.",
    ],
  },
  {
    title: "3. Cookies, Analytics & Third-Party Tools",
    icon: Lock,
    paragraphs: [
      "Our website uses standard analytics cookies and telemetry (such as Google Analytics) to understand aggregate visitor traffic and improve content relevance. We may also utilize integrated business communication widgets (such as customer chat support) and cloud infrastructure providers that process session data strictly on our behalf under appropriate confidentiality safeguards.",
      "You may control or restrict cookies through your browser settings at any time. Disabling certain cookies may affect specific interactive preferences such as theme persistence.",
    ],
  },
  {
    title: "4. Data Security, Retention & Disclosure",
    icon: Lock,
    paragraphs: [
      "We maintain administrative, technical, and organizational security controls designed to protect personal information against unauthorized access, alteration, disclosure, or destruction.",
      "Personal data is retained only for as long as necessary to fulfill the purpose for which it was collected, manage ongoing client or applicant relationships, or comply with applicable statutory and regulatory obligations under Indian law (including applicable provisions of the Digital Personal Data Protection framework).",
    ],
  },
  {
    title: "5. Your Rights & Contacting Us",
    icon: Mail,
    paragraphs: [
      "You may request access to, correction of, or deletion of personal information you have submitted to Acceleron Solutions, or withdraw consent for future communications, by contacting our compliance and enquiries team directly.",
    ],
  },
];

function PrivacyPolicyPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <PageHero
        badge="LEGAL & DATA GOVERNANCE"
        title="Privacy Policy"
        subtitle="How Acceleron Solutions Pvt. Ltd. collects, processes, and safeguards personal information across our website and digital enquiries."
        breadcrumbs={[{ label: "Privacy Policy" }]}
        image="/Office Entrace Photo.JPG"
        ctaText="Contact Privacy Team"
        ctaHref="/contact#form"
      />

      <section className="container mx-auto px-4 sm:px-6 max-w-4xl relative z-10 py-12 sm:py-16 lg:py-20">
        <Reveal>
          <div className="rounded-2xl border border-border/70 bg-muted/20 p-5 sm:p-7 mb-10 text-sm text-muted-foreground leading-relaxed">
            <div className="font-bold text-foreground mb-1">Effective Date: November 2026</div>
            This Privacy Policy describes the practices of{" "}
            <strong className="text-foreground">{OFFICIAL_HQ.company}</strong> (part of The Gainwell
            Group) regarding personal data collected through{" "}
            <span className="text-foreground font-medium">https://www.acceleronsolutions.io/</span>.
          </div>
        </Reveal>

        <div className="space-y-6 sm:space-y-8">
          {POLICY_SECTIONS.map((sec, idx) => (
            <Reveal key={sec.title} delay={idx * 0.05}>
              <article className="rounded-3xl border border-border/70 bg-card p-6 sm:p-8 shadow-soft">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center shrink-0">
                    <sec.icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground">{sec.title}</h2>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 rounded-3xl border border-brand-red/30 bg-gradient-to-br from-card via-card to-brand-red/5 p-6 sm:p-8 shadow-card">
            <h2 className="text-xl font-bold text-foreground mb-3">Grievance & Privacy Contact</h2>
            <p className="text-sm text-muted-foreground mb-5">
              For questions, data access requests, or privacy concerns, reach out to our corporate office:
            </p>
            <div className="space-y-2.5 text-sm text-foreground/90 mb-6">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-red shrink-0 mt-1" />
                <span>
                  <strong>{OFFICIAL_HQ.company}</strong> — {OFFICIAL_HQ.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-red shrink-0" />
                <a
                  href={`mailto:${OFFICIAL_HQ.email}`}
                  className="font-semibold text-brand-red hover:underline"
                >
                  {OFFICIAL_HQ.email}
                </a>
              </div>
            </div>
            <Link
              to="/contact"
              hash="form"
              className="btn btn-primary btn-md inline-flex items-center gap-2"
            >
              <span>Submit an Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

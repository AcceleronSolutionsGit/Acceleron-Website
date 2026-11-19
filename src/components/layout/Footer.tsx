import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { OFFICIAL_HQ } from "../../constants/company";
import { getAssetUrl } from "../../lib/assets";

export const GAINWELL_GROUP_LOGO = "/Gainwell_Group_SVG_logo file.svg";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0a0f1d] text-slate-300 pt-16 sm:pt-20 pb-12 border-t border-slate-800/80">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 sm:pb-16 border-b border-slate-800/80">
          {/* Brand & Lineage Column */}
          <div className="lg:col-span-4 space-y-4 sm:space-y-5">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-block cursor-pointer"
              aria-label="Acceleron Solutions Home"
            >
              <img
                src={getAssetUrl("/logo.png")}
                alt="Acceleron Solutions"
                className="w-52 sm:w-60 lg:w-64 max-w-full h-auto object-contain brightness-0 invert opacity-95 transition-opacity hover:opacity-100"
              />
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Acceleron Solutions is the enterprise technology arm of the Gainwell Group, engineering high-impact digital transformation through SAP, Zoho, predictive AI, and mission-critical cloud software.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-3 p-3 rounded-md border border-slate-800 bg-slate-900/60">
                <img
                  src={getAssetUrl(GAINWELL_GROUP_LOGO)}
                  alt="Gainwell Group"
                  className="h-7 w-auto object-contain brightness-0 invert opacity-90 shrink-0"
                />
                <div className="border-l border-slate-800 pl-3">
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
                    A Gainwell Group Company
                  </div>
                  <div className="text-xs text-slate-300 font-medium">
                    80+ Years Industrial Legacy
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Practice Areas */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white">
              Practices &amp; Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <Link to="/services/sap" className="hover:text-white transition-colors">
                  SAP S/4HANA &amp; Cloud ERP
                </Link>
              </li>
              <li>
                <Link to="/services/zoho" className="hover:text-white transition-colors">
                  Zoho Enterprise Automation
                </Link>
              </li>
              <li>
                <Link to="/services/manageengine" className="hover:text-white transition-colors">
                  ITSM &amp; ManageEngine Operations
                </Link>
              </li>
              <li>
                <Link to="/services/software-development/custom-software-application-development" className="hover:text-white transition-colors">
                  Custom Software Engineering
                </Link>
              </li>
              <li>
                <Link to="/services/software-development/custom-ai-application-development" className="hover:text-white transition-colors">
                  Applied AI &amp; Analytics
                </Link>
              </li>
              <li>
                <Link to="/services/it-infrastructure/network-security-implementation" className="hover:text-white transition-colors">
                  Cyber Security &amp; Infrastructure
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Industries & Company */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white">
              Industries
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <Link to="/industries/mining" className="hover:text-white transition-colors">
                  Mining &amp; Heavy Fleet
                </Link>
              </li>
              <li>
                <Link to="/industries/discrete-manufacturing" className="hover:text-white transition-colors">
                  Discrete Manufacturing
                </Link>
              </li>
              <li>
                <Link to="/industries/capital-goods" className="hover:text-white transition-colors">
                  Capital Goods &amp; ETO
                </Link>
              </li>
              <li>
                <Link to="/industries/transportation-services-logistics" className="hover:text-white transition-colors">
                  Logistics &amp; Supply Chain
                </Link>
              </li>
              <li>
                <Link to="/industries/healthcare" className="hover:text-white transition-colors">
                  Healthcare &amp; Life Sciences
                </Link>
              </li>
              <li>
                <Link to="/industries/engineering-construction-operations" className="hover:text-white transition-colors">
                  Engineering &amp; Construction
                </Link>
              </li>
            </ul>
          </div>

          {/* Global Headquarters & Direct Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs uppercase tracking-widest font-bold text-white">
              Global Headquarters
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">
                    {OFFICIAL_HQ.company}
                  </span>
                  <span className="text-xs leading-relaxed text-slate-400">
                    {OFFICIAL_HQ.address}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Mail className="h-4 w-4 text-brand-red shrink-0" />
                <a
                  href={`mailto:${OFFICIAL_HQ.email}`}
                  className="hover:text-white transition-colors text-xs font-medium text-slate-300"
                >
                  {OFFICIAL_HQ.email}
                </a>
              </div>

              <div className="pt-2">
                <Link
                  to="/contact"
                  hash="form"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-red-400 transition-colors"
                >
                  <span>Connect with practice leaders</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Legal, Compliance & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Acceleron Solutions Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/about" className="hover:text-slate-300 transition-colors">
              About Acceleron
            </Link>
            <Link to="/culture" className="hover:text-slate-300 transition-colors">
              Culture &amp; Careers
            </Link>
            <Link to="/csr" className="hover:text-slate-300 transition-colors">
              CSR
            </Link>
            <Link to="/contact" hash="form" className="hover:text-slate-300 transition-colors">
              Contact Us
            </Link>
            <a href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

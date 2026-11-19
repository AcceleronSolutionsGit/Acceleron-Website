import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ShieldCheck, Zap, Heart, Leaf, MapPin, ArrowRight, ArrowUpRight, Globe, Phone, Mail, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal, WaveDivider } from "../ui/Animations";
import { useEffect, useState, useCallback, lazy, Suspense } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { getAssetUrl } from "../../lib/assets";

// Dynamically import LeafletMap to prevent SSR window crashes
const LeafletMap = lazy(() => import('./LeafletMap'));

export function WhyChooseUs() {
  const reasons = [
    { title: "Deep Domain Expertise", desc: "Backed by Gainwell Group's industrial heritage, we speak the real operational language of mining, manufacturing, and heavy engineering.", icon: ShieldCheck, img: "/why/deep-domain-expertise-acceleron-solutions.webp" },
    { title: "End-to-End Execution", desc: "From board-level digital strategy through custom development to 24×7 steady-state managed operations, we take single-point accountability. ", icon: Zap, img: "/why/end-to-end-execution-acceleron-solutions.webp" },
    { title: "Measurable P&L Impact", desc: "We don't just ship software code; we focus strictly on business outcomes—reducing downtime, improving safety, and optimizing operational costs.", icon: ArrowUpRight, img: "/why/measurable-p-l-impact-acceleron-solutions.webp" },
  ];
  return (
    <section className="relative bg-background py-14 sm:py-20 border-b border-border/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="text-xs uppercase tracking-widest text-brand-red font-bold">Why Choose Us</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-foreground">
            A partner built for the long haul.
          </h2>
        </Reveal>
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-lg min-h-[300px] sm:min-h-[330px] h-full flex flex-col justify-end p-5 sm:p-5.5 border border-border hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-xs">
                {/* Base Image */}
                <img
                  src={r.img}
                  alt={r.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark Overlay for optimal readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />

                {/* Content Container */}
                <div className="relative z-10 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 bg-white/10 backdrop-blur-xs rounded-md flex items-center justify-center text-white border border-white/20 shrink-0">
                      <r.icon className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="text-xl font-bold text-white leading-tight">
                      {r.title}
                    </h3>
                  </div>

                  <p className="text-white/85 text-xs sm:text-sm leading-relaxed">
                    {r.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Minimalist CTA button */}
        <Reveal delay={0.3}>
          <div className="mt-10 sm:mt-14 text-center">
            <a
              href="#contact"
              onClick={(e) => {
                const el = document.getElementById("contact") || document.getElementById("form");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.location.href = "/contact#form";
                }
              }}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark px-7 py-3 text-sm font-semibold text-white shadow-xs transition-colors cursor-pointer"
            >
              Partner with us
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export interface CsrCarouselImage {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

/**
 * Four (4) CSR showcase images for the auto-scrolling infinite carousel.
 * You can easily update, replace, or customize these 4 images and their titles.
 */
export const CSR_CAROUSEL_IMAGES: CsrCarouselImage[] = [
  // {
  //   src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=75&w=800",
  //   alt: "Sustainability & Green Future",
  //   title: "Acceleron Cares Initiative",
  //   subtitle: "Environmental stewardship & sustainability",
  // },
  {
    src: "/csr/blood donation/Blood-donation-Acceleron-Solutions-3.png.webp",
    alt: "Blood Donation Drive",
    title: "Blood Donation Drive",
    subtitle: "Leadership in action with Philanthropic Technical Association",
  },
  {
    src: "/csr/winter clothes/Winter-Cloths-to-Elderly-People-CSR-Acceleron-Solutions-5.png.webp",
    alt: "Winter Warmth Initiative for Elderly",
    title: "Winter Warmth Campaign",
    subtitle: "Delivering blankets, warmth & care to senior citizens",
  },
  {
    src: "/csr/food donation/Food Donation - Acceleron Solution.webp",
    alt: "Community Food Relief & Nutrition",
    title: "Nourishing Communities",
    subtitle: "Nutritional staple kits for daily-wage households",
  },
];

export function CsrImageCarousel({
  images = CSR_CAROUSEL_IMAGES,
  autoScrollInterval = 3500,
}: {
  images?: CsrCarouselImage[];
  autoScrollInterval?: number;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    duration: 30,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Automatically scroll one after another in infinite loop (pauses on hover)
  useEffect(() => {
    if (!emblaApi || isPaused) return;

    const timer = setInterval(() => {
      emblaApi.scrollNext();
    }, autoScrollInterval);

    return () => clearInterval(timer);
  }, [emblaApi, isPaused, autoScrollInterval]);

  return (
    <div
      className="aspect-[4/3] rounded-lg overflow-hidden shadow-xs border border-border group relative select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="CSR Highlights Image Carousel"
    >
      {/* Embla Viewport */}
      <div className="overflow-hidden h-full w-full" ref={emblaRef}>
        <div className="flex h-full -ml-0">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative min-w-0 flex-[0_0_100%] h-full overflow-hidden"
            >
              {/* Gradient overlay for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10 pointer-events-none" />

              <img
                src={img.src}
                alt={img.alt || img.title || "CSR Image"}
                loading={idx === 0 ? "eager" : "lazy"}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Title & subtitle badge */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 z-20 pointer-events-none max-w-[70%] sm:max-w-[75%]">
                <p
                  className="text-white font-bold text-base sm:text-lg leading-tight"
                >
                  {img.title || "Acceleron Cares Initiative"}
                </p>
                {img.subtitle && (
                  <p
                    className="text-white/80 text-xs sm:text-sm mt-1 line-clamp-1"
                  >
                    {img.subtitle}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={scrollPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 h-8 w-8 rounded-md bg-black/60 hover:bg-black/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
        aria-label="Previous image"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={scrollNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 h-8 w-8 rounded-md bg-black/60 hover:bg-black/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
        aria-label="Next image"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Pagination Dot Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 z-20 flex items-center gap-1.5 bg-black/50 px-2.5 py-1.5 rounded-md">
        {images.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => scrollTo(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${selectedIndex === idx
                ? "w-4 bg-brand-red"
                : "w-1.5 bg-white/40 hover:bg-white/80"
              }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export function CSRSection({ images }: { images?: CsrCarouselImage[] }) {
  return (
    <section className="relative bg-muted/40 py-14 sm:py-20 border-b border-border/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 items-center">
          <div>
            <Reveal>
              <div className="text-xs uppercase tracking-widest text-brand-red font-bold">Acceleron Cares: CSR</div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-foreground">
                Building a Better Tomorrow
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 sm:mt-6 text-sm sm:text-base text-muted-foreground leading-relaxed">
                We believe technology should serve humanity. Through the ‘Acceleron Cares’ initiative, we invest in environmental sustainability, digital literacy, and community well-being, ensuring our growth creates a positive ripple effect worldwide.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="flex items-start gap-3.5 p-4 rounded-md border border-border bg-card shadow-xs">
                  <div className="h-8 w-8 rounded-md bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Leaf className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">
                      Green Future
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      Environmental stewardship &amp; carbon reduction
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-md border border-border bg-card shadow-xs">
                  <div className="h-8 w-8 rounded-md bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Heart className="h-4.5 w-4.5 text-brand-red" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">
                      Community First
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      Digital literacy &amp; workforce skill development
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/csr"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red hover:bg-brand-red-dark text-white px-6 py-2.5 text-xs sm:text-sm font-semibold shadow-xs transition-colors"
                >
                  <span>Explore CSR Initiatives</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/csr"
                  hash="initiatives"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card hover:bg-muted text-foreground px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-xs transition-colors"
                >
                  <span>View Impact &amp; Gallery</span>
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="relative">
            <Reveal delay={0.2}>
              <CsrImageCarousel images={images} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export interface LocationCardItem {
  city: string;
  country?: string;
  label: string;
  address: string;
  email?: string;
  phone?: string;
  phones?: string[];
  lat?: number;
  lng?: number;
  zoomLevel?: number;
  directionsUrl?: string;
  isHq?: boolean;
  isInternational?: boolean;
}

export const LOCATION_CARDS: LocationCardItem[] = [
  {
    city: "Kolkata Headquarters",
    country: "India",
    label: "Global HQ & Center of Excellence (CoE)",
    address: "3rd Floor, STPI IT Park, Block-DP, Plot-5/1, Sector V, Salt Lake, Kolkata – 700091, West Bengal, India",
    email: "enquiry@acceleronsolutions.io",
    phone: "033-35346200 / 033-35346222",
    phones: ["033-35346200", "033-35346222"],
    lat: 22.574625,
    lng: 88.438630,
    zoomLevel: 14,
    directionsUrl: "https://maps.app.goo.gl/PDjDU26TL5tt7HgD6",
    isHq: true,
  },
  {
    city: "Delhi NCR Hub",
    country: "India",
    label: "Enterprise Delivery Center",
    address: "Gainwell Ecotech II, 1-C/1, Udyog Vihar, Greater Noida, Delhi NCR – 201306, Uttar Pradesh, India",
    email: "enquiry@acceleronsolutions.io",
    phone: "033-35346200 / 033-35346222",
    phones: ["033-35346200", "033-35346222"],
    lat: 28.4986,
    lng: 77.5348,
    zoomLevel: 14,
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=28.4986,77.5348",
  },
  {
    city: "International Footprint",
    country: "Global Reach",
    label: "Strategic Client Reach & Operations",
    address: "Active enterprise engagements across USA (West Virginia), Australia (NSW), Singapore, and the Middle East",
    email: "enquiry@acceleronsolutions.io",
    lat: 20.0,
    lng: 35.0,
    zoomLevel: 2,
    isInternational: true,
  },
];

export function GlobalPresence() {
  const [activeLoc, setActiveLoc] = useState<LocationCardItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative bg-background py-14 sm:py-20 border-b border-border/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="mb-10 sm:mb-14">
            <div className="text-xs uppercase tracking-widest text-brand-red font-bold mb-3">Global Presence</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">Our Delivery Hubs</h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-3.5">
            {LOCATION_CARDS.map((loc, i) => (
              <Reveal key={loc.city} delay={i * 0.06}>
                <div
                  onClick={() => setActiveLoc(loc)}
                  className={`rounded-md border p-5 cursor-pointer transition-colors shadow-xs ${activeLoc?.city === loc.city
                      ? "border-brand-red bg-muted/60"
                      : "border-border bg-card hover:border-slate-400 dark:hover:border-slate-600"
                    }`}
                >
                  <div className="flex items-start justify-between gap-3 sm:gap-4">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div
                        className={`h-10 sm:h-11 w-10 sm:w-11 rounded-md flex items-center justify-center shrink-0 transition-colors ${activeLoc?.city === loc.city
                            ? "bg-brand-red text-white"
                            : "bg-muted text-brand-red"
                          }`}
                      >
                        {loc.isInternational ? (
                          <Globe className="h-5 w-5" />
                        ) : (
                          <MapPin className="h-5 w-5" />
                        )}
                      </div>
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <h3 className="text-base sm:text-lg font-bold text-foreground">{loc.city}</h3>
                          {loc.isHq && (
                            <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-brand-red text-white">
                              HQ
                            </span>
                          )}
                          {loc.country && <span className="text-xs text-muted-foreground">• {loc.country}</span>}
                        </div>
                        <p className="text-xs font-semibold text-brand-red">{loc.label}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed pt-1 break-words">
                          {loc.address}
                        </p>
                        {loc.phone && (
                          <div className="flex items-center gap-2 pt-1 text-xs text-foreground/90 font-medium">
                            <Phone className="h-3.5 w-3.5 text-brand shrink-0" />
                            <div className="flex flex-wrap items-center gap-x-2">
                              {loc.phones ? (
                                loc.phones.map((p, pIdx) => (
                                  <span key={pIdx} className="inline-flex items-center gap-1">
                                    {pIdx > 0 && <span className="text-muted-foreground">/</span>}
                                    <a
                                      href={`tel:${p.replace(/[^0-9+]/g, '')}`}
                                      onClick={(e) => e.stopPropagation()}
                                      className="hover:text-brand transition-colors"
                                    >
                                      {p}
                                    </a>
                                  </span>
                                ))
                              ) : (
                                <a
                                  href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="hover:text-brand transition-colors"
                                >
                                  {loc.phone}
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                        {loc.email && (
                          <div className="flex items-center gap-2 pt-0.5 text-xs text-muted-foreground">
                            <Mail className="h-3.5 w-3.5 text-brand shrink-0" />
                            <a
                              href={`mailto:${loc.email}`}
                              onClick={(e) => e.stopPropagation()}
                              className="hover:text-brand transition-colors"
                            >
                              {loc.email}
                            </a>
                          </div>
                        )}
                        {loc.directionsUrl && (
                          <div className="pt-2">
                            <a
                              href={loc.directionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:underline transition-colors"
                            >
                              <span>Get Directions</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 mt-1 transition-transform ${activeLoc?.city === loc.city ? "text-brand-red translate-x-1" : "text-muted-foreground/30"
                        }`}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="relative">
            <Reveal delay={0.2}>
              <div className="rounded-md border border-border overflow-hidden shadow-xs">
                {mounted ? (
                  <Suspense fallback={<div className="h-[320px] sm:h-[400px] md:h-[500px] w-full bg-muted/20 animate-pulse" />}>
                    <LeafletMap activeLocation={activeLoc} />
                  </Suspense>
                ) : (
                  <div className="h-[320px] sm:h-[400px] md:h-[500px] w-full bg-muted/20 animate-pulse" />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// Set to true when you want to make the Insights section visible again
const SHOW_INSIGHTS_SECTION = false;

export function InsightsSection() {
  // Hidden for now; change SHOW_INSIGHTS_SECTION to true to display later
  if (!SHOW_INSIGHTS_SECTION) return null;

  const posts = [
    { title: "The Future of SAP S/4HANA", tag: "Tech Pulse", image: "/SAP_Homepage.jpg" },
    { title: "Zero-Trust Architecture in 2026", tag: "Security", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=75&w=600&auto=format&fit=crop" },
    { title: "Acceleron Wins Excellence Award", tag: "Company News", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=75&w=600&auto=format&fit=crop" },
  ];
  return (
    <>
      <section className="relative bg-muted py-16 sm:py-20 border-b border-border/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
          <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
              <div>
                <div className="text-xs uppercase tracking-widest text-brand-red font-bold">Insights</div>
                <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
                  Perspectives & Tech Pulse
                </h2>
              </div>
              <Link to="/blog" className="flex items-center gap-2 text-foreground hover:text-brand-red font-semibold transition-colors text-sm">
                Read all perspectives <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            {posts.map((post, i) => (
              <Reveal key={post.title} delay={i * 0.1}>
                <Link to="/blog" className="group block h-full">
                  <div className="rounded-md border border-border bg-card overflow-hidden hover:border-slate-400 dark:hover:border-slate-600 transition-all h-full shadow-xs">
                    <div className="h-48 overflow-hidden relative">
                      <img src={getAssetUrl(post.image)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 bg-slate-900/90 text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-sm border border-white/10 shadow-xs">
                        {post.tag}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold text-foreground group-hover:text-brand-red transition-colors line-clamp-2">{post.title}</h3>
                      <div className="mt-4 text-xs font-semibold text-brand-red flex items-center gap-1">
                        Read article <ArrowUpRight className="h-3 w-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

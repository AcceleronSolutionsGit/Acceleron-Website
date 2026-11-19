import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Pickaxe, Factory, Boxes, Truck, Zap, Building2, Activity } from "lucide-react";
import { Reveal, WaveDivider } from "../../components/ui/Animations";
import { PageHero } from "../../components/ui/PageHero";
import { Link } from "@tanstack/react-router";
import { getAssetUrl } from "../../lib/assets";
import { INDUSTRIES_DATA } from "../../data/industriesData";

export const Route = createFileRoute("/industries/")({
  head: () => ({
    meta: [
      { title: "Industries & Verticals — Acceleron Solutions" },
      { name: "description", content: "Deep operational tech solutions across Mining, Discrete Manufacturing, Capital Goods, Logistics, Healthcare, and Construction." },
    ],
  }),
  component: IndustriesHub,
});

const ICON_MAP: Record<string, any> = {
  mining: Pickaxe,
  "discrete-manufacturing": Factory,
  "capital-goods": Boxes,
  "transportation-services-logistics": Truck,
  healthcare: Activity,
  utilities: Zap,
  "engineering-construction-operations": Building2,
};

function IndustriesHub() {
  const industriesList = Object.values(INDUSTRIES_DATA);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      <PageHero
        title="We Build for Heavy Industry & Enterprise Operations"
        subtitle="Our solutions are forged in the reality of mines, manufacturing plants, logistics hubs, and healthcare facilities—where software reliability directly impacts production and safety."
        breadcrumbs={[{ label: "Industries" }]}
        image="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=75&w=1200&auto=format&fit=crop"
        ctaText="Discuss Your Industry Needs"
        ctaHref="/contact"
      />

      {/* Industries Grid */}
      <section className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10 py-14 sm:py-20">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-xs uppercase tracking-widest text-brand-red font-bold mb-3">Sectors We Transform</div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-foreground">
              Industry Verticals &amp; Domain Mastery
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {industriesList.map((ind, idx) => {
            const IconComp = ICON_MAP[ind.slug] || Factory;
            return (
              <Reveal key={ind.slug} delay={0.08 * idx}>
                <Link
                  to={`/industries/${ind.slug}` as any}
                  className="block group rounded-md overflow-hidden border border-border bg-card hover:border-slate-400 dark:hover:border-slate-600 transition-colors shadow-xs h-full flex flex-col justify-between"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-muted">
                    <img
                      src={getAssetUrl(ind.image)}
                      alt={ind.title}
                      loading="lazy"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                    <div className="absolute bottom-4 left-6 flex h-10 w-10 items-center justify-center rounded-md bg-brand-red text-white">
                      <IconComp className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 pt-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-brand-red transition-colors">
                        {ind.slug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')}
                      </h3>
                      <p className="text-muted-foreground text-xs leading-relaxed mb-6">
                        {ind.overview}
                      </p>
                    </div>
                    <div className="flex items-center text-xs font-semibold text-brand-red mt-auto">
                      Explore Vertical Solutions <ArrowRight className="ml-1.5 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <WaveDivider from="dark" to="white" />
    </main>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { businessVentures } from "@/data/business-ventures";
import BusinessVentureCard from "@/components/BusinessVentureCard";

export default function Companies() {
  const featuredVentureNames = [
    "Atlas Properties",
    "Maine News Now",
    "Choice Auto Sales",
    "Spin City Laundry",
  ];
  const featuredVentures = featuredVentureNames.flatMap((name) => {
    const venture = businessVentures.find((item) => item.name === name);
    return venture ? [venture] : [];
  });

  return (
    <section id="companies" className="relative overflow-hidden py-24 theme-shell">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/2 rounded-full bg-[#2f88ff] blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[500px] w-[500px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#c23652] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="theme-title mb-4 text-4xl font-bold md:text-5xl">
            Business Ventures
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-[#a6b5cc]">
            Building companies that serve communities across Maine and beyond.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
          {featuredVentures.map((venture) => (
            <BusinessVentureCard key={venture.name} venture={venture} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/business-ventures"
            className="hero-cta-nav home-cta home-cta-wide"
          >
            <span className="hero-cta-nav-inner">
              <span className="hero-cta-nav-label">Explore All {businessVentures.length} Ventures</span>
              <span className="home-cta-icon-badge">
                <ArrowRight className="h-4 w-4" />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BusinessVentureCard from "@/components/BusinessVentureCard";
import { businessVentures } from "@/data/business-ventures";

export const metadata: Metadata = {
  title: "Business Ventures | Nathan Reardon",
  description:
    "Explore Nathan Reardon's business ventures across automotive, real estate, laundry, hospitality, grooming, media, printing, and software.",
  alternates: { canonical: "https://nathanreardon.com/business-ventures" },
  openGraph: {
    title: "Business Ventures | Nathan Reardon",
    description:
      "Explore companies across automotive, real estate, laundry, hospitality, grooming, media, printing, and software.",
    url: "https://nathanreardon.com/business-ventures",
    type: "website",
  },
};

export default function BusinessVenturesPage() {
  return (
    <div className="page-shell relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 theme-grid opacity-[0.18]" />
        <div className="absolute left-[8%] top-36 h-96 w-96 rounded-full bg-[#2f88ff]/10 blur-3xl" />
        <div className="absolute right-[6%] top-[28rem] h-96 w-96 rounded-full bg-[#c23652]/10 blur-3xl" />
      </div>

      <section className="relative z-10 px-6 pb-16 pt-32 text-center md:pt-36">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="page-back-link mb-8">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Home</span>
          </Link>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#8ec7ff]">
            Nathan Reardon · Company Portfolio
          </p>
          <h1 className="theme-title mb-5 text-4xl font-bold md:text-6xl">
            Business Ventures
          </h1>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#a6b5cc] md:text-xl">
            A portfolio of companies serving customers in automotive, real estate,
            laundry, hospitality, grooming, media, printing, and technology.
          </p>
        </div>
      </section>

      <section className="relative z-10 px-6 pb-24" aria-label="Business ventures">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {businessVentures.map((venture) => (
            <BusinessVentureCard key={venture.name} venture={venture} />
          ))}
        </div>
      </section>

      <section className="relative z-10 px-6 pb-24 text-center">
        <div className="mx-auto max-w-3xl border-t border-[#365072]/70 pt-12">
          <h2 className="theme-title mb-4 text-2xl font-bold md:text-3xl">
            Interested in working together?
          </h2>
          <p className="mb-7 text-[#a6b5cc]">
            Get in touch to discuss a business, partnership, or collaboration.
          </p>
          <Link href="/contact" className="hero-cta-nav home-cta home-cta-wide">
            <span className="hero-cta-nav-inner">
              <span className="hero-cta-nav-label">Contact Nathan</span>
              <span className="home-cta-icon-badge">
                <ArrowRight className="h-4 w-4" />
              </span>
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}

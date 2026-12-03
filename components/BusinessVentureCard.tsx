import Image from "next/image";
import { Building2, ExternalLink, Newspaper } from "lucide-react";
import type { BusinessVenture } from "@/data/business-ventures";

export default function BusinessVentureCard({ venture }: { venture: BusinessVenture }) {
  const Icon = venture.icon === "news" ? Newspaper : Building2;

  return (
    <article className="group relative h-full overflow-hidden rounded-3xl theme-panel p-6 md:p-8 transition-all duration-500 hover:border-[#7cb8ff]/50 hover:shadow-2xl hover:shadow-[#2f88ff]/10">
      <div className={`absolute inset-0 bg-gradient-to-br ${venture.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

      <div className="relative z-10 flex h-full flex-col items-center text-center">
        <div className="relative mb-7 flex h-32 w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors group-hover:border-[#dce9ff]/20">
          <Image
            src={venture.logo}
            alt={`${venture.name} logo`}
            fill
            sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 30vw"
            className="object-contain p-4 transition-all duration-500 group-hover:brightness-110"
          />
        </div>

        <div className="mb-2 flex items-center gap-3">
          <Icon className="h-5 w-5 text-[#8ec7ff]" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#8ec7ff]">
            {venture.role}
          </span>
        </div>

        <h2 className="mb-4 text-2xl font-bold text-white transition-colors group-hover:text-[#dce9ff]">
          {venture.name}
        </h2>
        <p className="mb-8 flex-grow leading-relaxed text-[#a6b5cc]">
          {venture.description}
        </p>

        {venture.url && (
          <a
            href={venture.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta-nav home-cta home-cta-wide"
          >
            <span className="hero-cta-nav-inner">
              <span className="hero-cta-nav-label">Visit Website</span>
              <span className="home-cta-icon-badge">
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </span>
          </a>
        )}
      </div>

      <div className={`pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-tr-3xl rounded-bl-full bg-gradient-to-bl ${venture.color} opacity-10`} />
    </article>
  );
}

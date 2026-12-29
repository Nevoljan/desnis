import { ReactNode } from "react";
import Image from "next/image";
import { AltaNapaLogo, CompassLogo, HessenLogo, OutliersLogo } from "./BrandLogos";
import { assets } from "@/lib/assets";
import { cn } from "@/lib/utils";

export type ShowcaseItem = {
  name: string;
  img: string;
  color: string;
  href?: string;
  logoNode?: ReactNode; // legacy brand logo components
  logo?: string; // image-based logo (Figma export)
  logoW?: number;
  logoH?: number;
};

const sc = assets.showcase;

// Showcase cards: a brand screenshot with its logo, revealed on hover. The hover
// color is the prevailing (average) color of each screenshot. logoW/logoH are the
// Figma logo dimensions (the exported logos have a fixed aspect ratio).
export const showcaseCards: ShowcaseItem[] = [
  { name: "Outliers", img: assets.cardFrame13, href: "https://www.joinoutliers.com/", logoNode: <OutliersLogo />, color: "#43201c" },
  { name: "Hessen Kräuter", img: assets.cardWebDesign, href: "https://www.hessenkraeuter.de/", logoNode: <HessenLogo />, color: "#2c6db4" },
  { name: "Compass Energy Solutions", img: assets.cardMockup, href: "https://www.compassenergy.solar/", logoNode: <CompassLogo />, color: "#41474d" },
  { name: "Alta Napa", img: assets.cardGreenery, href: "https://www.altanapawines.com/", logoNode: <AltaNapaLogo />, color: "#3c4a2b" },
  { name: "CONROO", img: sc.conroo.img, href: "https://www.conroo.com/", logo: sc.conroo.logo, logoW: 127, logoH: 16, color: "#6084a1" },
  { name: "Veloura", img: sc.veloura.img, href: "https://www.veloura.solutions/", logo: sc.veloura.logo, logoW: 109, logoH: 32, color: "#2d2e2b" },
  { name: "SquidHaus", img: sc.squidhaus.img, href: "https://squidhaus.webflow.io/", logo: sc.squidhaus.logo, logoW: 73, logoH: 20, color: "#3f2c23" },
  { name: "incorporify", img: sc.incorporify.img, href: "https://incorporify.com/", logo: sc.incorporify.logo, logoW: 138, logoH: 20, color: "#103278" },
  { name: "UnderTheRadar", img: sc.utr.img, href: "https://www.undertheradar.agency/", logo: sc.utr.logo, logoW: 67, logoH: 20, color: "#605850" },
  { name: "Letiti", img: sc.letiti.img, href: "https://letiti.webflow.io/", logo: sc.letiti.logo, logoW: 57, logoH: 26, color: "#58342e" },
  { name: "Vilindent", img: sc.vilindent.img, href: "https://www.vilindent.rs/", logo: sc.vilindent.logo, logoW: 82, logoH: 32, color: "#3f7c99" },
  { name: "Bulkstream", img: sc.bulkstream.img, href: "https://www.bulkstream.com/", logo: sc.bulkstream.logo, logoW: 124, logoH: 19, color: "#2a3a3c" },
  { name: "Veneda", img: sc.veneda.img, href: "https://www.veneda.rs/", logo: sc.veneda.logo, logoW: 96, logoH: 24, color: "#442d1c" },
  { name: "Invertolux", img: sc.invertolux.img, href: "https://www.invertolux.com/", logo: sc.invertolux.logo, logoW: 95, logoH: 16, color: "#b4b4b4" },
  { name: "Peak Energy", img: sc.peakEnergy.img, href: "https://www.peakenergyfzco.com/", logo: sc.peakEnergy.logo, logoW: 82, logoH: 24, color: "#313234" },
  { name: "African Gas & Oil", img: sc.agol.img, href: "https://www.agol.co.ke/", logo: sc.agol.logo, logoW: 95, logoH: 35, color: "#5d5d5c" },
];

/** One client card. Used by the homepage carousel and the service pages. */
export function ShowcaseCard({
  card: c,
  className,
  sizes = "278px",
}: {
  card: ShowcaseItem;
  className?: string;
  sizes?: string;
}) {
  const cls = cn(
    "group/card relative block h-[398px] w-[278px] shrink-0 overflow-hidden rounded-2xl transition-transform duration-300 hover:scale-[1.02]",
    className,
  );
  const inner = (
    <>
      <Image
        src={c.img}
        alt={c.name}
        fill
        sizes={sizes}
        draggable={false}
        className="pointer-events-none object-cover transition-opacity duration-500 group-hover/card:opacity-0"
      />
      <div className="pointer-events-none absolute inset-x-0 top-7 z-10 flex justify-center transition-all duration-500 ease-out group-hover/card:top-[38%] group-hover/card:-translate-y-1/2 group-hover/card:scale-110">
        {c.logoNode ?? (
          <Image
            src={c.logo!}
            alt={`${c.name} logo`}
            width={c.logoW!}
            height={c.logoH!}
            draggable={false}
            className="max-w-none"
          />
        )}
      </div>
      <span className="absolute bottom-4 right-4 z-10 flex size-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors duration-300 group-hover/card:bg-white group-hover/card:text-ink">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </svg>
      </span>
    </>
  );

  return c.href ? (
    <a
      href={c.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${c.name} (opens in a new tab)`}
      draggable={false}
      style={{ backgroundColor: c.color }}
      className={cls}
    >
      {inner}
    </a>
  ) : (
    <div role="group" aria-label={c.name} style={{ backgroundColor: c.color }} className={cls}>
      {inner}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SocialStack } from "./SocialStack";
import { SearchCard } from "./SearchCard";
import { flowHover } from "@/components/ui/flow-hover-button";
import { assets } from "@/lib/assets";
import { SERVICES, type Service } from "@/lib/services";

function LearnMore({ service }: { service: Service }) {
  return (
    <Link
      href={service.href}
      className={flowHover("light", "rounded-xl px-4 py-3 text-sm font-semibold")}
    >
      {/* The hidden part gives each link its own text for Google and screen readers. */}
      <span>
        Learn more<span className="sr-only"> about {service.name}</span>
      </span>
    </Link>
  );
}

const columns = [
  {
    service: SERVICES.web,
    visual: (
      <div className="relative aspect-[277/213] w-[277px] max-w-full overflow-hidden rounded-xl">
        <Image src={assets.whatWeDo} alt="" fill sizes="277px" className="object-contain" />
      </div>
    ),
  },
  { service: SERVICES.seo, visual: <SearchCard /> },
  { service: SERVICES.social, visual: <SocialStack /> },
];

export function Services() {
  return (
    <section id="what-we-do" className="relative pt-20 lg:pt-24">
      <Container>
        <Reveal>
          <h2 className="text-[34px] leading-tight tracking-[-1.44px] sm:text-[40px] lg:text-[48px]">
            What we do
          </h2>
          <p className="mt-6 max-w-[474px] text-lg font-light leading-7 text-white/65">
            One team for your entire web presence. We design and build it, get it
            ranking on Google and AI search, then create the content that keeps it
            growing.
          </p>
        </Reveal>
      </Container>

      {/* Full-width top line, matching the bottom separator */}
      <div className="mt-12 md:border-t md:border-white/10">
        <Container>
          {/* Transparent columns; bottom line is shared with the next section */}
          <Reveal className="grid gap-y-12 md:grid-cols-3 md:gap-0 md:border-x md:border-white/10 md:divide-x md:divide-white/10" stagger={0.12}>
            {columns.map((c) => (
              <div
                key={c.service.name}
                className="flex min-w-0 min-h-[440px] flex-col items-center justify-between gap-8 px-6 py-10 text-center sm:px-8"
              >
                <h3 className="text-xl tracking-[-0.4px]">{c.service.name}</h3>
                <div className="flex flex-1 items-center justify-center">{c.visual}</div>
                <LearnMore service={c.service} />
              </div>
            ))}
          </Reveal>
        </Container>
      </div>
    </section>
  );
}

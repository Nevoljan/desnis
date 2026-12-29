import { ComponentProps, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { Reveal } from "./Reveal";
import { ShowcaseCard, showcaseCards } from "./ShowcaseCard";
import { flowHover } from "@/components/ui/flow-hover-button";
import { assets } from "@/lib/assets";
import { WHATSAPP_URL } from "@/lib/contact";
import { PLANS, type PlanSlug } from "@/lib/plans";
import { serviceSchema } from "@/lib/schema";
import { SERVICES, type ServiceKey } from "@/lib/services";

const h2 = "max-w-[725px] text-[34px] leading-tight tracking-[-1.44px] sm:text-[40px] lg:text-[48px]";
const lead = "max-w-[580px] text-lg font-light leading-7 text-white/65";
const inlineLinks = "[&_a]:text-white [&_a]:underline [&_a]:underline-offset-2";

/**
 * Shared shell for the service pages: hero, the page's own sections, links to
 * the other two services, and the closing call to action.
 */
export function ServicePage({
  service,
  title,
  intro,
  visual,
  children,
}: {
  service: ServiceKey;
  title: ReactNode;
  intro: string;
  visual: ReactNode;
  children: ReactNode;
}) {
  const others = (Object.keys(SERVICES) as ServiceKey[]).filter((key) => key !== service);

  return (
    <main className="relative min-h-screen bg-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema(SERVICES[service])).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <section className="relative isolate overflow-hidden pb-16 pt-32 lg:pb-24 lg:pt-40">
        {/* The homepage hero's backdrop as a still, so these pages skip the video. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <Image src={assets.heroVideoPoster} alt="" fill sizes="100vw" loading="eager" className="object-cover" />
          <div className="absolute inset-0 bg-[rgb(31,44,50)]/75" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(11,11,12,0)_0%,rgba(11,11,12,0.35)_55%,#0b0b0c_100%)]" />
        </div>
        {/* Hairline under the navbar */}
        <div className="absolute inset-x-0 top-24 h-px bg-white/10" />

        <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <Reveal stagger={0.12} start="top 95%">
            <h1 className="max-w-[725px] text-[40px] leading-[1.05] tracking-[-1.2px] sm:text-[52px] lg:text-[60px] lg:tracking-[-1.8px]">
              {title}
            </h1>
            <p className={`mt-7 ${lead}`}>{intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <Link
                href="/contact"
                className={flowHover("dark", "rounded-xl px-6 py-3 text-base tracking-[-0.32px]")}
              >
                Get in touch
              </Link>
              <Link
                href="/#pricing"
                className={flowHover("light", "rounded-xl px-6 py-3 text-base tracking-[-0.32px]")}
              >
                See pricing
              </Link>
            </div>
          </Reveal>
          {/* SocialStack drags within its grandparent, so keep these two levels. */}
          <Reveal start="top 95%" delay={0.15}>
            <div className="flex min-h-[260px] items-center justify-center">{visual}</div>
          </Reveal>
        </Container>
      </section>

      {children}

      <ServiceSection title="What else we do">
        <Reveal className="mt-12 grid gap-4 md:grid-cols-2">
          {others.map((key) => (
            <Link
              key={key}
              href={SERVICES[key].href}
              className="sfx-hover block rounded-2xl border border-white/10 p-8 transition-colors hover:border-white/30 hover:bg-white/[0.06]"
            >
              <h3 className="text-2xl tracking-[-0.96px]">{SERVICES[key].name}</h3>
              <p className="mt-2 text-base font-light leading-6 text-white/65">{SERVICES[key].summary}</p>
            </Link>
          ))}
        </Reveal>
      </ServiceSection>

      <section className="border-t border-white/10 py-20 lg:py-24">
        <Container>
          <Reveal stagger={0.12}>
            <h2 className={h2}>Tell us about your project</h2>
            <p className={`mt-6 ${lead}`}>
              Whether you&rsquo;re starting something new or improving what you have, we&rsquo;re
              happy to help. We&rsquo;ll get back to you fast.
            </p>
            <div className="mt-8 flex items-center gap-2">
              <Link
                href="/contact"
                className={flowHover("dark", "rounded-xl px-6 py-3 text-base tracking-[-0.32px]")}
              >
                Get in touch
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sfx-hover flex items-center gap-2.5 rounded-xl bg-accent py-3 pl-5 pr-6 text-base font-medium tracking-[-0.32px] text-ink transition-opacity hover:opacity-90"
              >
                <Image src={assets.whatsapp} alt="" width={24} height={24} />
                WhatsApp
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      <Footer />
    </main>
  );
}

export function ServiceSection({
  title,
  intro,
  aside,
  children,
}: {
  title: string;
  intro?: ReactNode;
  /** Sits to the right of the title and intro on desktop, below them on mobile. */
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-t border-white/10 py-16 lg:py-24">
      <Container className={aside ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto]" : ""}>
        <Reveal stagger={0.12}>
          <h2 className={h2}>{title}</h2>
          {intro && <p className={`mt-6 ${lead} ${inlineLinks}`}>{intro}</p>}
        </Reveal>
        {aside && <Reveal>{aside}</Reveal>}
        {children}
      </Container>
    </section>
  );
}

/** Short explanations under hairlines: three per row when they divide by three. */
export function ServicePoints({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <Reveal
      className={`mt-12 grid gap-x-10 gap-y-10 ${items.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
    >
      {items.map((item) => (
        <div key={item.title} className="border-t border-white/10 pt-6">
          <h3 className="text-xl tracking-[-0.4px]">{item.title}</h3>
          <p className={`mt-3 text-base font-light leading-7 text-white/65 ${inlineLinks}`}>{item.text}</p>
        </div>
      ))}
    </Reveal>
  );
}

/** Which pricing plan fits. Prices stay on the homepage so they live in one place. */
export function ServicePlans({ plans }: { plans: { slug: PlanSlug; text: string }[] }) {
  return (
    <Reveal className="mt-12 grid gap-4 md:grid-cols-2">
      {plans.map(({ slug, text }) => {
        const label = PLANS.find((plan) => plan.slug === slug)!.label;
        return (
          <article key={slug} className="glass flex flex-col items-start rounded-2xl p-8">
            <h3 className="text-2xl tracking-[-0.96px]">{label}</h3>
            <p className="mt-2 mb-8 text-base font-light leading-7 text-white/65">{text}</p>
            <Link
              href={`/contact?plan=${slug}`}
              className={flowHover("light", "mt-auto w-full rounded-xl py-3 text-sm font-semibold")}
            >
              <span>
                Reach out<span className="sr-only"> about the {label}</span>
              </span>
            </Link>
          </article>
        );
      })}
    </Reveal>
  );
}

/** Client cards from the homepage carousel, picked by name. */
export function ServiceWork({ names }: { names: string[] }) {
  return (
    <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {names.map((name) => (
        <div key={name}>
          <ClientCard
            name={name}
            className="w-full"
            sizes="(min-width: 1280px) 278px, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      ))}
    </Reveal>
  );
}

export function ClientCard({
  name,
  ...props
}: { name: string } & Omit<ComponentProps<typeof ShowcaseCard>, "card">) {
  const card = showcaseCards.find((item) => item.name === name);
  // Fails the build when a client is renamed or removed from the carousel.
  if (!card) throw new Error(`No showcase card named "${name}"`);
  return <ShowcaseCard card={card} {...props} />;
}

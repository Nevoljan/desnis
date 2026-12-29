import { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { PageSection, PageShell, Points } from "./PageShell";
import { Reveal } from "./Reveal";
import { ShowcaseCard, showcaseCards } from "./ShowcaseCard";
import { flowHover } from "@/components/ui/flow-hover-button";
import { PLANS, type PlanSlug } from "@/lib/plans";
import { serviceSchema } from "@/lib/schema";
import { SERVICES, type ServiceKey } from "@/lib/services";

export { PageSection as ServiceSection, Points as ServicePoints };

/** A service page: the shared shell plus links to the two closest services. */
export function ServicePage({
  service,
  title,
  intro,
  visual,
  price,
  children,
}: {
  service: ServiceKey;
  title: ReactNode;
  intro: string;
  visual: ReactNode;
  /** Fixed price in euros, for services that have one. */
  price?: number;
  children: ReactNode;
}) {
  const { name, href, related } = SERVICES[service];

  return (
    <PageShell
      crumbs={[
        { name: "Services", href: "/services" },
        { name, href },
      ]}
      title={title}
      intro={intro}
      visual={visual}
      schema={serviceSchema(SERVICES[service], price)}
    >
      {children}

      <PageSection title="What else we do" intro={<Link href="/services">See all services</Link>}>
        <Reveal className="mt-12 grid gap-4 md:grid-cols-2">
          {related.map((key) => (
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
      </PageSection>
    </PageShell>
  );
}

/** Which pricing plan fits. Prices stay on the pricing page. */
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

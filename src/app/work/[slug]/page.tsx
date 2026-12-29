import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppSection } from "@/components/AppSection";
import { Accent, LinkRows, PageSection, PageShell, Points, Stats, button } from "@/components/PageShell";
import { Container } from "@/components/Container";
import { ClientCard } from "@/components/ServicePage";
import { showcaseCards } from "@/components/ShowcaseCard";
import { flowHover } from "@/components/ui/flow-hover-button";
import { CASE_STUDIES } from "@/lib/caseStudies";
import { SERVICES } from "@/lib/services";
import { client } from "@/lib/work";

// Only the projects in lib/caseStudies.ts exist. Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) notFound();
  return {
    title: study.metaTitle,
    description: study.description,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = CASE_STUDIES.findIndex((item) => item.slug === slug);
  const study = CASE_STUDIES[index];
  if (!study) notFound();

  const site = showcaseCards.find((card) => card.name === study.client)?.href;
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <PageShell
      crumbs={[
        { name: "Work", href: "/work" },
        { name: study.client, href: `/work/${slug}` },
      ]}
      title={
        <>
          {study.title} <Accent>{study.accent}</Accent>
        </>
      }
      intro={study.intro}
      visual={<ClientCard name={study.client} sizes="278px" />}
      actions={
        <>
          {site && (
            <a href={site} target="_blank" rel="noopener noreferrer" className={flowHover("dark", button)}>
              Visit the website
            </a>
          )}
          <Link href="/work" className={flowHover("light", button)}>
            All work
          </Link>
        </>
      }
    >
      <section className="border-t border-white/10 py-10">
        <Container>
          <dl className="flex flex-wrap gap-x-14 gap-y-6">
            {study.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm font-light text-white/65">{fact.label}</dt>
                <dd className="mt-1 text-lg tracking-[-0.36px]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {study.results && (
        <PageSection title={study.results.title} intro={study.results.intro}>
          <Stats items={study.results.stats} />
          <p className="mt-10 max-w-[680px] text-sm font-light leading-6 text-white/65">{study.results.source}</p>
        </PageSection>
      )}

      {study.sections.map((section) => (
        <PageSection key={section.title} title={section.title} intro={section.intro}>
          <Points items={section.points} />
        </PageSection>
      ))}

      {study.showApp && (
        <div className="border-t border-white/10 py-8 lg:py-16">
          <AppSection lead="Outliers is the members app we made for Lukas Pakter, founder of Haus and Outliers. Tap a feature to see it, or watch the whole film." />
        </div>
      )}

      <PageSection title="Keep reading">
        <LinkRows
          items={[
            {
              href: `/work/${next.slug}`,
              meta: "Next project",
              title: next.client,
              text: client(next.client).site,
            },
            ...study.services.map((key) => ({
              href: SERVICES[key].href,
              meta: "Service",
              title: SERVICES[key].name,
              text: SERVICES[key].summary,
            })),
          ]}
        />
      </PageSection>
    </PageShell>
  );
}

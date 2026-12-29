import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { MadeSection } from "@/components/Made";
import { Accent, PageSection, PageShell, Points, Stats, WhatsAppButton, button } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { ServiceWork } from "@/components/ServicePage";
import { flowHover } from "@/components/ui/flow-hover-button";
import { CALENDLY_URL } from "@/lib/contact";
import { aboutSchema } from "@/lib/schema";
import { TEAM } from "@/lib/team";

const description =
  "Desnis is Veljko Cvetković and Stevan Stojanović, a developer and a designer from Serbia. Meet the two people who will design and build your website.";

export const metadata: Metadata = {
  title: "About Us: Meet the Team",
  description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell
      crumbs={[{ name: "About", href: "/about" }]}
      title={
        <>
          Two founders, and{" "}
          <span className="whitespace-nowrap">
            <Accent>no one in between</Accent>
          </span>
        </>
      }
      intro="Desnis is Veljko Cvetković and Stevan Stojanović. The people you meet on the first call are the people who design and build your project."
      actions={
        <>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={flowHover("dark", button)}>
            Book a call
          </a>
          <WhatsAppButton />
        </>
      }
      schema={aboutSchema(description)}
    >
      <section className="border-t border-white/10 py-16 lg:py-24">
        <Container>
          <h2 className="sr-only">The team</h2>
          <Reveal className="grid gap-x-10 gap-y-16 md:grid-cols-2">
            {TEAM.map((person) => (
              <article key={person.slug} id={person.slug} className="scroll-mt-24">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white/5">
                  <Image
                    src={person.photo}
                    alt={`Portrait of ${person.name}`}
                    fill
                    sizes="(min-width: 1240px) 580px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
                <h3 className="mt-7 text-[28px] leading-tight tracking-[-1.12px] sm:text-[32px]">{person.name}</h3>
                <p className="mt-1 text-lg font-light text-white/65">{person.role}</p>
                <p className="mt-5 max-w-[520px] text-lg font-light leading-7 text-white/75">{person.text}</p>
                <ul aria-label={`What ${person.name} takes care of`} className="mt-6 flex flex-wrap gap-2">
                  {person.handles.map((item) => (
                    <li key={item} className="rounded-full border border-white/12 px-4 py-2 text-sm font-light text-white/75">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </Reveal>
        </Container>
      </section>

      <PageSection
        title="What we bring to a project"
        intro="Between us we have years at an enterprise Webflow agency and design work for AI, fintech and security startups. A company of five gets the same care."
      >
        <Stats
          items={[
            { value: "128", label: "websites built", note: "Before we started 24MADE, for clients from Germany to Dubai" },
            { value: "5", label: "countries in our portfolio", note: "Germany, the US, the UAE, Kenya and Serbia" },
            { value: "30", label: "days for an iPhone app", note: "Outliers, with its backend and admin dashboard" },
          ]}
        />
      </PageSection>

      <PageSection title="How we work">
        <Points
          items={[
            {
              title: "You talk to the people who do the work",
              text: "There is no account manager to pass your message on. You write to us and we answer.",
            },
            {
              title: "Design and code are one team",
              text: "The design is drawn by someone who knows how it will be built. Nothing gets lost on the way to the browser.",
            },
            {
              title: "AI does the slow parts",
              text: "It helps us with research, first drafts and code. What the site says, how it looks and the last check stay with us.",
            },
            {
              title: "Prices are public",
              text: (
                <>
                  You can read <Link href="/pricing">every price</Link> before you write to us, and they
                  are the same for everyone.
                </>
              ),
            },
            {
              title: "We say when you need less",
              text: "Sometimes a few hours on the site you have are enough. Sometimes one simple page is. We would rather tell you than sell you more.",
            },
            {
              title: "What we make is yours",
              text: "When a project is done, the website belongs to you. If you stay with us, it’s because the work is good.",
            },
          ]}
        />
      </PageSection>

      <PageSection
        title="See the work"
        intro={
          <>
            From an LPG terminal in Kenya to a dental practice in Niš. Open{" "}
            <Link href="/work">our projects</Link> and judge for yourself, or read how{" "}
            <Link href="/work/vilindent">Vilindent</Link> got to the first page of Google.
          </>
        }
      >
        <ServiceWork names={["African Gas & Oil", "Vilindent", "Outliers", "Alta Napa"]} />
      </PageSection>

      <MadeSection />
    </PageShell>
  );
}

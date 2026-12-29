import { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { Footer } from "./Footer";
import { JsonLd } from "./JsonLd";
import { Navbar } from "./Navbar";
import { Reveal } from "./Reveal";
import { Rise } from "./Rise";
import { flowHover } from "@/components/ui/flow-hover-button";
import { assets } from "@/lib/assets";
import { WHATSAPP_URL } from "@/lib/contact";
import type { Stat } from "@/lib/caseStudies";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { cn } from "@/lib/utils";

export const h2 =
  "max-w-[725px] text-[34px] leading-tight tracking-[-1.44px] sm:text-[40px] lg:text-[48px]";
export const lead = "max-w-[580px] text-lg font-light leading-7 text-white/65";
export const inlineLinks =
  "[&_a]:text-white [&_a]:underline [&_a]:underline-offset-2 [&_a]:transition-colors [&_a:hover]:text-accent";
export const button = "rounded-xl px-6 py-3 text-base tracking-[-0.32px]";

const CLOSING = {
  title: "Tell us about your project",
  text: "Whether you’re starting something new or improving what you have, we’re happy to help. We’ll get back to you fast.",
  button: "Get in touch",
};

/** The words in the page title that are set in the serif italic. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="font-serif text-[1.125em] italic">{children}</span>;
}

/**
 * Everything the inner pages share: navigation, hero, breadcrumb, the page's own
 * sections, the closing call to action and the footer.
 */
export function PageShell({
  crumbs,
  title,
  intro,
  visual,
  actions,
  schema,
  closing = CLOSING,
  lang,
  children,
}: {
  /** The pages above this one and the page itself, without the homepage. */
  crumbs: Crumb[];
  title: ReactNode;
  intro: ReactNode;
  visual?: ReactNode;
  /** Buttons under the intro. Defaults to contact and pricing. */
  actions?: ReactNode;
  schema?: object;
  closing?: typeof CLOSING;
  /** Set when the page is not in English. */
  lang?: string;
  children: ReactNode;
}) {
  return (
    <main className="relative min-h-screen bg-ink" lang={lang}>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {schema && <JsonLd data={schema} />}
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

        <Container
          className={cn(visual && "grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16")}
        >
          <Rise>
            <Breadcrumb crumbs={crumbs} />
            <h1 className="max-w-[800px] text-[40px] leading-[1.05] tracking-[-1.2px] sm:text-[52px] lg:text-[60px] lg:tracking-[-1.8px]">
              {title}
            </h1>
            <p className={cn("mt-7", lead, inlineLinks)}>{intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {actions ?? (
                <>
                  <Link href="/contact" className={flowHover("dark", button)}>
                    Get in touch
                  </Link>
                  <Link href="/pricing" className={flowHover("light", button)}>
                    See pricing
                  </Link>
                </>
              )}
            </div>
          </Rise>
          {visual && (
            // SocialStack drags within its grandparent, so keep these two levels.
            <Rise>
              <div className="flex min-h-[260px] items-center justify-center">{visual}</div>
            </Rise>
          )}
        </Container>
      </section>

      {children}

      <section className="border-t border-white/10 py-20 lg:py-24">
        <Container>
          <Reveal stagger={0.12}>
            <h2 className={h2}>{closing.title}</h2>
            <p className={cn("mt-6", lead)}>{closing.text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <Link href="/contact" className={flowHover("dark", button)}>
                {closing.button}
              </Link>
              <WhatsAppButton />
            </div>
          </Reveal>
        </Container>
      </section>

      <Footer />
    </main>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="sfx-hover flex items-center gap-2.5 rounded-xl bg-accent py-3 pl-5 pr-6 text-base font-medium tracking-[-0.32px] text-ink transition-opacity hover:opacity-90"
    >
      <Image src={assets.whatsapp} alt="" width={24} height={24} />
      WhatsApp
    </a>
  );
}

function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm font-light text-white/65">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className="transition-colors hover:text-white">
            Desnis
          </Link>
        </li>
        {crumbs.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center gap-2">
            <span aria-hidden className="text-white/30">
              /
            </span>
            {index === crumbs.length - 1 ? (
              <span aria-current="page">{crumb.name}</span>
            ) : (
              <Link href={crumb.href} className="transition-colors hover:text-white">
                {crumb.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageSection({
  id,
  title,
  intro,
  aside,
  children,
}: {
  id?: string;
  title: string;
  intro?: ReactNode;
  /** Sits to the right of the title and intro on desktop, below them on mobile. */
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-white/10 py-16 lg:py-24">
      <Container className={aside ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto]" : ""}>
        <Reveal stagger={0.12}>
          <h2 className={h2}>{title}</h2>
          {intro && <p className={cn("mt-6", lead, inlineLinks)}>{intro}</p>}
        </Reveal>
        {aside && <Reveal>{aside}</Reveal>}
        {children}
      </Container>
    </section>
  );
}

/** Short explanations under hairlines: three per row when they divide by three. */
export function Points({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <Reveal
      className={`mt-12 grid gap-x-10 gap-y-10 ${items.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
    >
      {items.map((item) => (
        <div key={item.title} className="border-t border-white/10 pt-6">
          <h3 className="text-xl tracking-[-0.4px]">{item.title}</h3>
          <p className={cn("mt-3 text-base font-light leading-7 text-white/65", inlineLinks)}>{item.text}</p>
        </div>
      ))}
    </Reveal>
  );
}

/** Three large numbers. Each one says what it counts and where it comes from. */
export function Stats({ items }: { items: Stat[] }) {
  return (
    <Reveal>
      <dl className="mt-12 grid gap-10 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col border-t border-white/10 pt-6">
            <dt className="mt-3 text-xl tracking-[-0.4px]">{item.label}</dt>
            <dd className="order-first text-[64px] leading-none tracking-[-2.6px] tabular-nums">{item.value}</dd>
            {item.note && <dd className="mt-2 text-base font-light leading-6 text-white/65">{item.note}</dd>}
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

/** Questions on the left, answers on the right, all open so nothing is hidden. */
export function Questions({ items }: { items: { question: string; answer: ReactNode }[] }) {
  return (
    <Reveal className="mt-12 border-b border-white/10" stagger={0.06}>
      {items.map((item) => (
        <div
          key={item.question}
          className="grid gap-3 border-t border-white/10 py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10"
        >
          <h3 className="text-xl leading-7 tracking-[-0.4px]">{item.question}</h3>
          <p className={cn("max-w-[640px] text-base font-light leading-7 text-white/65", inlineLinks)}>
            {item.answer}
          </p>
        </div>
      ))}
    </Reveal>
  );
}

/** Full-width rows that link to other pages: name, one sentence, arrow. */
export function LinkRows({ items }: { items: { href: string; title: string; text: string; meta?: string }[] }) {
  return (
    <Reveal className="mt-12 border-b border-white/10" stagger={0.06}>
      {items.map((item) => (
        <div key={item.href} className="border-t border-white/10">
          <Link
            href={item.href}
            className="sfx-hover group grid gap-x-10 gap-y-2 py-7 transition-colors hover:bg-white/[0.03] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_24px] md:items-center"
          >
            <span>
              {item.meta && <span className="mb-1 block text-sm font-light text-white/65">{item.meta}</span>}
              <h3 className="text-2xl leading-8 tracking-[-0.96px]">{item.title}</h3>
            </span>
            <span className="text-base font-light leading-6 text-white/65">{item.text}</span>
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="hidden text-white/65 transition duration-300 group-hover:translate-x-1 group-hover:text-white md:block"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      ))}
    </Reveal>
  );
}

import { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { flowHover } from "@/components/ui/flow-hover-button";
import { euro, landingPagePrice, made } from "@/lib/pricing";
import { cn } from "@/lib/utils";

// 24MADE is our own product for people who don't need, or can't pay for, a full
// agency project. It keeps its own colors here (the green cutting mat, the paper
// price tags) so nobody mistakes its prices for Desnis prices.

const mat =
  "relative isolate overflow-hidden rounded-2xl bg-[#1c5e3d] bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:32px_32px]";
const madeButton =
  "sfx-hover inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-base font-medium tracking-[-0.32px] text-[#1c5e3d] transition-opacity hover:opacity-90";

const COPY = {
  en: {
    title: "Not ready for an agency budget?",
    text: "24MADE is our other product, from the same two people. You get one custom page, never a template. Approve the brief today and it’s live tomorrow. You pay nothing until then.",
    button: "See 24MADE",
    rent: ["Rent a site", "/mo", "No setup fee, cancel anytime"],
    buy: ["Buy it once", "First year of hosting free"],
  },
  sr: {
    title: "Budžet nije za agenciju?",
    text: "24MADE je naš drugi proizvod, iza kog stoji isti tim. Dobijate jednu stranu po meri, bez šablona. Odobrite kratak opis danas i sajt je sutra na internetu. Do tada ne plaćate ništa. Sajt 24made.com je na engleskom, a pisati nam možete na srpskom.",
    button: "Pogledajte 24MADE",
    rent: ["Najam", "/mes.", "Bez početne naknade, otkažete kad želite"],
    buy: ["Kupovina", "Prva godina hostinga besplatna"],
  },
};

function MadeName() {
  return (
    <p className="flex items-center gap-2 text-lg font-semibold tracking-[-0.36px]">
      <Image src="/assets/24made-mark.svg" alt="" width={20} height={20} />
      24MADE
    </p>
  );
}

function Tag({ className, name, price, note }: { className: string; name: string; price: ReactNode; note: string }) {
  return (
    <div className={cn("w-[200px] rounded-2xl p-5 text-[#141518] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)]", className)}>
      <p className="text-sm">{name}</p>
      <p className="mt-1 text-[34px] leading-none tracking-[-1.4px]">{price}</p>
      <p className="mt-3 text-sm leading-5 text-[#141518]/75">{note}</p>
    </div>
  );
}

/** One card that sends people with a smaller budget to 24made.com. */
export function MadeCard({ language = "en", className }: { language?: keyof typeof COPY; className?: string }) {
  const copy = COPY[language];
  return (
    <aside
      aria-label="24MADE"
      className={cn(mat, "grid items-center gap-12 p-8 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:p-14", className)}
    >
      <div>
        <MadeName />
        <h2 className="mt-6 max-w-[520px] text-[30px] leading-tight tracking-[-1.2px] sm:text-[36px]">{copy.title}</h2>
        <p className="mt-4 max-w-[520px] text-lg font-light leading-7 text-white/85">{copy.text}</p>
        <a href={made.url} target="_blank" rel="noopener" className={cn("mt-8", madeButton)}>
          {copy.button}
        </a>
      </div>
      <div className="flex max-sm:flex-col max-sm:gap-4 sm:pr-4">
        <Tag
          className="-rotate-3 bg-[#e9dd72]"
          name={copy.rent[0]}
          price={
            <>
              {euro(made.rent)}
              <span className="text-xl tracking-[-0.4px]">{copy.rent[1]}</span>
            </>
          }
          note={copy.rent[2]}
        />
        <Tag
          className="rotate-3 bg-[#fe95ac] max-sm:self-end sm:-ml-3 sm:mt-10"
          name={copy.buy[0]}
          price={euro(made.buy)}
          note={copy.buy[1]}
        />
      </div>
    </aside>
  );
}

/** The card as a page section of its own. */
export function MadeSection({ language }: { language?: keyof typeof COPY }) {
  return (
    <section className="border-t border-white/10 py-16 lg:py-24">
      <Container>
        <Reveal>
          <MadeCard language={language} />
        </Reveal>
      </Container>
    </section>
  );
}

const rows = [
  { label: "Price", made: `${euro(made.rent)} a month, or ${euro(made.buy)} once`, desnis: `From ${euro(landingPagePrice)}, paid once` },
  { label: "Size", made: `One page, up to ${made.sections} sections`, desnis: "One page, a full website or an app" },
  { label: "Design", made: "Custom, with one round of changes", desnis: "Custom, with a logo, motion and copy if you need them" },
  { label: "Time", made: "Live the day after you approve the brief", desnis: "Days or weeks, depending on the size" },
  { label: "Google", made: "Search setup is an extra", desnis: "Search setup is included" },
  { label: "After launch", made: "Hosting and small edits are part of the rent", desnis: "The site is yours, with no monthly fee to us" },
];

/** 24MADE and Desnis next to each other, with the same six questions. */
export function MadeCompare() {
  return (
    <Reveal className="mt-12 grid gap-4 lg:grid-cols-2">
      <article className={cn(mat, "flex flex-col p-8 sm:p-10")}>
        <MadeName />
        <h3 className="mt-6 text-2xl leading-8 tracking-[-0.96px]">You know what to say and want it online this week</h3>
        <Rows items={rows.map((row) => ({ label: row.label, value: row.made }))} />
        <a href={made.url} target="_blank" rel="noopener" className={cn("mt-8 w-full", madeButton)}>
          See 24MADE
        </a>
      </article>
      <article className="glass flex flex-col rounded-2xl p-8 sm:p-10">
        <p className="text-lg font-semibold tracking-[-0.36px]">Desnis</p>
        <h3 className="mt-6 text-2xl leading-8 tracking-[-0.96px]">You need a brand people remember, or to rank and grow</h3>
        <Rows items={rows.map((row) => ({ label: row.label, value: row.desnis }))} />
        <Link href="/contact" className={flowHover("light", "mt-8 w-full rounded-xl px-6 py-3 text-base tracking-[-0.32px]")}>
          Tell us about your project
        </Link>
      </article>
    </Reveal>
  );
}

function Rows({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="mt-8 mb-auto">
      {items.map((item) => (
        <div key={item.label} className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-t border-white/15 py-3.5 text-base">
          <dt className="font-light text-white/75">{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

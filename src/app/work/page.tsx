import type { Metadata } from "next";
import Link from "next/link";
import { Accent, PageSection, PageShell } from "@/components/PageShell";
import { WorkGrid } from "@/components/WorkGrid";
import { CLIENTS, WORK_GROUPS } from "@/lib/work";

export const metadata: Metadata = {
  title: "Our Work: Websites & Apps",
  description:
    "Websites and an iPhone app from the Desnis portfolio: energy, logistics software, healthcare, wine and private networks. Open each one and see it live.",
  alternates: { canonical: "/work" },
};

const INTROS: Record<(typeof WORK_GROUPS)[number], React.ReactNode> = {
  "Energy and industry": (
    <>
      Terminals, solar and energy trading. More about{" "}
      <Link href="/industries/energy">websites for energy companies</Link>.
    </>
  ),
  "Software and services": "Companies that sell something you can’t hold, so the website has to explain it.",
  "Communities and brands": "A private network, a creator programme and products people buy by how they look.",
  "Food, wine and health": "Businesses people visit or taste, from Napa to Niš.",
};

export default function WorkPage() {
  return (
    <PageShell
      crumbs={[{ name: "Work", href: "/work" }]}
      title={
        <>
          Work you can <Accent>open and judge</Accent>
        </>
      }
      intro={`${CLIENTS.length} clients, from an LPG terminal in Kenya to a dental practice in Niš. Click a card to visit the website.`}
    >
      {WORK_GROUPS.map((group) => (
        <PageSection key={group} title={group} intro={INTROS[group]}>
          <WorkGrid names={CLIENTS.filter((item) => item.group === group).map((item) => item.name)} />
        </PageSection>
      ))}
    </PageShell>
  );
}

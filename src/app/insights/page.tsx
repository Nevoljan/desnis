import type { Metadata } from "next";
import { Accent, LinkRows, PageSection, PageShell } from "@/components/PageShell";
import { INSIGHTS } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights on Websites & Search",
  description:
    "Short articles from the team at Desnis about website prices, design and search. We write about work we did ourselves, including what went wrong.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <PageShell
      crumbs={[{ name: "Insights", href: "/insights" }]}
      title={
        <>
          Things we learned by <Accent>doing them</Accent>
        </>
      }
      intro="Short articles about website prices, design and search. We only write about work we did ourselves."
    >
      <PageSection title="Articles">
        <LinkRows
          items={Object.values(INSIGHTS).map((item) => ({
            href: item.href,
            title: item.title,
            text: item.description,
          }))}
        />
      </PageSection>
    </PageShell>
  );
}

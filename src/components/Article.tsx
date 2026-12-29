import { ReactNode } from "react";
import { Container } from "./Container";
import { LinkRows, PageSection, PageShell } from "./PageShell";
import { articleSchema } from "@/lib/schema";
import type { Insight } from "@/lib/insights";

const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** An article: the shared shell, a reading column and links to what comes next. */
export function Article({
  insight,
  title,
  intro,
  next,
  children,
}: {
  insight: Insight;
  title: ReactNode;
  /** The short answer. People and AI search both read this first. */
  intro: ReactNode;
  next: { href: string; title: string; text: string; meta?: string }[];
  children: ReactNode;
}) {
  return (
    <PageShell
      crumbs={[
        { name: "Insights", href: "/insights" },
        { name: insight.metaTitle, href: insight.href },
      ]}
      title={title}
      intro={intro}
      actions={
        <p className="text-sm font-light text-white/65">
          By Desnis, <time dateTime={insight.updated}>{date.format(new Date(insight.updated))}</time>
        </p>
      }
      schema={articleSchema(insight)}
    >
      <article className="border-t border-white/10 py-16 lg:py-24">
        <Container>
          <div className="max-w-[680px] text-lg font-light leading-8 text-white/75 [&_a:hover]:text-accent [&_a]:text-white [&_a]:underline [&_a]:underline-offset-2 [&_a]:transition-colors [&_h2]:mb-5 [&_h2]:mt-16 [&_h2]:text-[28px] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-1.12px] [&_h2]:text-white sm:[&_h2]:text-[32px] [&_h2:first-child]:mt-0 [&_li]:mt-3 [&_li]:pl-2 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-6 [&_strong]:font-medium [&_strong]:text-white [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6">
            {children}
          </div>
        </Container>
      </article>

      <PageSection title="Keep reading">
        <LinkRows items={next} />
      </PageSection>
    </PageShell>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Accent, button, lead } from "@/components/PageShell";
import { flowHover } from "@/components/ui/flow-hover-button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="relative min-h-screen bg-ink">
      <Navbar />
      <div className="absolute inset-x-0 top-24 h-px bg-white/10" />
      <Container className="pb-28 pt-40 lg:pt-52">
        <h1 className="max-w-[725px] text-[40px] leading-[1.05] tracking-[-1.2px] sm:text-[52px] lg:text-[60px] lg:tracking-[-1.8px]">
          This page <Accent>doesn’t exist</Accent>
        </h1>
        <p className={`mt-7 ${lead}`}>
          The address may be old or have a typo. These pages are a good place to start.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Link href="/" className={flowHover("dark", button)}>
            Homepage
          </Link>
          <Link href="/work" className={flowHover("light", button)}>
            Our work
          </Link>
          <Link href="/services" className={flowHover("light", button)}>
            What we do
          </Link>
        </div>
      </Container>
      <Footer />
    </main>
  );
}

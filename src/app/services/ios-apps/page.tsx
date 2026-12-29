import type { Metadata } from "next";
import Link from "next/link";
import { AppSection } from "@/components/AppSection";
import { Accent, Questions } from "@/components/PageShell";
import {
  ClientCard,
  ServicePage,
  ServicePlans,
  ServicePoints,
  ServiceSection,
} from "@/components/ServicePage";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "iOS App Design & Development",
  description: SERVICES.ios.description,
  alternates: { canonical: SERVICES.ios.href },
};

export default function IosAppsPage() {
  return (
    <ServicePage
      service="ios"
      title={
        <>
          iPhone apps, from first sketch to <Accent>the App Store</Accent>
        </>
      }
      intro="We design and build iOS apps in one team. Our app for Outliers took 30 days, with member profiles, chat, events, payments and the backend behind them."
      visual={<ClientCard name="Outliers" sizes="278px" />}
    >
      <div className="border-t border-white/10 py-8 lg:py-16">
        <AppSection lead="Outliers is the members app we made for Lukas Pakter, founder of Haus and Outliers. Tap a feature to see it, or watch the whole film." />
      </div>

      <ServiceSection
        title="What is inside the Outliers app"
        intro={
          <>
            Outliers is an application-only network for young entrepreneurs. The app gives its members
            one place to meet. Read more <Link href="/work/outliers">about the project</Link>.
          </>
        }
      >
        <ServicePoints
          items={[
            {
              title: "Home feed",
              text: "The first screen shows what is new: the next event, a featured member and news from the group.",
            },
            {
              title: "Member directory",
              text: "Members can look each other up and see who does what before they write.",
            },
            {
              title: "Direct chat",
              text: "Conversations stay in the app, so members don’t have to swap numbers to talk.",
            },
            {
              title: "Events and payments",
              text: "A member finds an event and pays for it in the same place.",
            },
            {
              title: "Business listings",
              text: "Members show their companies to the rest of the group.",
            },
            {
              title: "An admin dashboard",
              text: "The people who run Outliers manage it from a dashboard on the web. We built that too, and the backend that connects the two.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="App or website?"
        intro="An app costs more to build and has to be installed. We will tell you when a website is enough."
      >
        <ServicePoints
          items={[
            {
              title: "Build an app when",
              text: "The same people come back often, you need notifications, or the camera, location or payments on the phone are a real part of what you offer.",
            },
            {
              title: "Start with a website when",
              text: "People find you through Google, visit once or twice, or you are still finding out whether anyone wants the product.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection
        title="How to start"
        intro="Every app is different, so there is no list price. Tell us what it should do and we will scope it with you."
      >
        <ServicePlans
          plans={[
            {
              slug: "desnis-club",
              text: "Design and development every month, for a product that keeps growing after its first version.",
            },
            {
              slug: "hour-package",
              text: "A set of hours for a prototype, a new screen or changes to an app you already have.",
            },
          ]}
        />
      </ServiceSection>

      <ServiceSection title="Common questions">
        <Questions
          items={[
            {
              question: "Can every app be ready in 30 days?",
              answer:
                "No. That was the time for Outliers. The number of screens, payments, user roles and connections to other systems decide how long yours takes.",
            },
            {
              question: "What do you build the apps with?",
              answer:
                "With SwiftUI, Apple’s own framework. The app looks and behaves like the rest of the phone, and new iOS features can be used as they come out.",
            },
            {
              question: "Do you build for Android?",
              answer:
                "The apps we show here are for iPhone. If you need Android as well, tell us at the start, because it changes how the app should be built.",
            },
            {
              question: "What does Apple need from us?",
              answer:
                "A paid Apple Developer account in your company’s name. That way the app belongs to you and not to the agency that made it.",
            },
          ]}
        />
      </ServiceSection>
    </ServicePage>
  );
}

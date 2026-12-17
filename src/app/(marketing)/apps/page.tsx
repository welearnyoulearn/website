import Link from "next/link";
import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/marketing/section";
import { CtaSection } from "@/components/marketing/cta-section";
import { Hero } from "@/components/marketing/hero";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { apps, playDeveloperUrl } from "@/lib/apps";
import { Button } from "@/components/ui/button";
import { getFeatureAccent } from "@/lib/feature-accent";
import { siteConfig } from "@/lib/site-config";
import { ArrowRight, Smartphone } from "lucide-react";

export const metadata: Metadata = {
  title: "WLYL Apps — parent, teacher and student apps for Android",
  description:
    "WLYL (We Learn You Learn) has three Android apps: a parent app, a teacher app and a student app. Each uses the same school data as the web portals and sends push alerts.",
  alternates: { canonical: "/apps" },
  openGraph: { url: "/apps" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "WLYL apps",
  itemListElement: apps.map((app, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "MobileApplication",
      "@id": `${siteConfig.url}/apps/${app.slug}#app`,
      name: app.name,
      url: `${siteConfig.url}/apps/${app.slug}`,
      operatingSystem: "Android",
      applicationCategory: "EducationalApplication",
      ...(app.playStoreUrl
        ? { installUrl: app.playStoreUrl, downloadUrl: app.playStoreUrl, sameAs: app.playStoreUrl }
        : {}),
    },
  })),
};

export default function AppsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero
        eyebrow="Apps"
        title="One app for each person in the school"
        description="Parents, teachers and students each get their own Android app on Google Play. They use the same login and the same school data as the web portals, and send push alerts that open the right screen."
        variant="warm"
        actions={
          <Button size="lg" render={<a href={playDeveloperUrl} target="_blank" rel="noopener" />}>
            <Smartphone className="size-4" />
            See all WLYL apps on Google Play
          </Button>
        }
      />

      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="The apps"
            title="Parent, teacher and student"
            description="Schools give each person their login. The same login works on the web and in the app for that role."
          />
        </Reveal>
        <RevealGroup className="mt-14 grid gap-5 lg:grid-cols-3" stagger={0.08}>
          {apps.map((app) => {
            const a = getFeatureAccent(app.accent);
            return (
              <RevealItem key={app.slug}>
                <div
                  className={`group flex h-full flex-col rounded-2xl border p-7 transition-shadow hover:shadow-lg ${a.tint}`}
                >
                  <div className={`flex size-11 items-center justify-center rounded-xl text-white ${a.bg}`}>
                    <app.icon className="size-5" />
                  </div>
                  <h2 className="mt-5 text-xl font-semibold">{app.name}</h2>
                  <p className={`mt-1 text-sm font-medium ${a.text}`}>{app.tagline}</p>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{app.summary}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                    {app.playStoreUrl && (
                      <Button
                        size="sm"
                        render={<a href={app.playStoreUrl} target="_blank" rel="noopener" />}
                      >
                        <Smartphone className="size-4" />
                        Get it on Google Play
                      </Button>
                    )}
                    <Link
                      href={`/apps/${app.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary"
                    >
                      About the {app.audience.toLowerCase()} app
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
        <Reveal>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Already have a login?{" "}
            <a href={siteConfig.appUrl} className="font-medium text-primary hover:underline">
              Sign in on the web
            </a>
            .
          </p>
        </Reveal>
      </Section>

      <CtaSection
        title="Want the apps for your school?"
        description="We set up your school, its people and their logins, then the apps work for everyone on day one."
      />
    </>
  );
}

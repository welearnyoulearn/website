import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/marketing/section";
import { CtaSection } from "@/components/marketing/cta-section";
import { Hero } from "@/components/marketing/hero";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { apps, getApp } from "@/lib/apps";
import { getFeature } from "@/lib/features";
import { getFeatureAccent } from "@/lib/feature-accent";
import { siteConfig } from "@/lib/site-config";
import { ArrowLeft, ArrowRight, Check, Smartphone } from "lucide-react";

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) return {};
  return {
    title: app.seoTitle,
    description: app.seoDescription,
    alternates: { canonical: `/apps/${app.slug}` },
    openGraph: { url: `/apps/${app.slug}`, title: app.seoTitle, description: app.seoDescription },
  };
}

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getApp(slug);
  if (!app) notFound();

  const accent = getFeatureAccent(app.accent);
  const related = app.relatedFeatures
    .map((s) => getFeature(s))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const otherApps = apps.filter((a) => a.slug !== app.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": `${siteConfig.url}/apps/${app.slug}#app`,
    name: app.name,
    alternateName: `${siteConfig.shortName} ${app.audience.replace(/s$/, "")} App`,
    description: app.seoDescription,
    url: `${siteConfig.url}/apps/${app.slug}`,
    operatingSystem: "Android",
    applicationCategory: "EducationalApplication",
    applicationSubCategory: "School management app",
    audience: { "@type": "Audience", audienceType: app.audience },
    featureList: app.featureList,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    isPartOf: { "@id": `${siteConfig.url}/#software` },
    ...(app.playStoreUrl
      ? { installUrl: app.playStoreUrl, downloadUrl: app.playStoreUrl, sameAs: app.playStoreUrl }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero
        eyebrow={app.tagline}
        title={app.name}
        description={app.summary}
        className="pb-16 sm:pb-20"
        actions={
          <>
            {app.playStoreUrl && (
              <Button
                size="lg"
                render={<a href={app.playStoreUrl} target="_blank" rel="noopener" />}
              >
                <Smartphone className="size-4" />
                Get it on Google Play
              </Button>
            )}
            <Button
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              render={<Link href="/apps" />}
            >
              <ArrowLeft className="size-4" />
              All apps
            </Button>
          </>
        }
      />

      <Section className="pb-0 sm:pb-0">
        <Reveal>
          <SectionHeading eyebrow={`For ${app.audience.toLowerCase()}`} title="What the app does" align="left" />
        </Reveal>
        <RevealGroup className="mt-12 grid gap-3 sm:grid-cols-2" stagger={0.04}>
          {app.bullets.map((b) => (
            <RevealItem key={b}>
              <div className="flex items-start gap-3 rounded-xl border bg-card p-4">
                <div className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${accent.ring}`}>
                  <Check className={`size-3 ${accent.text}`} />
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">{b}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section>
        <Reveal>
          <div className={`rounded-2xl border p-7 ${accent.tint}`}>
            <h2 className="text-xl font-semibold">How to get it</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              {app.playStoreUrl
                ? "Install it from Google Play on any Android phone, then sign in with the login your school gave you."
                : "Your school gives you the app and your login when it sets you up on WLYL."}{" "}
              The same login also works on the web at{" "}
              <a href={siteConfig.appUrl} className="font-medium text-primary hover:underline">
                welearnyoulearn.com
              </a>
              .
            </p>
            {app.playStoreUrl && (
              <Button
                className="mt-5"
                render={<a href={app.playStoreUrl} target="_blank" rel="noopener" />}
              >
                <Smartphone className="size-4" />
                Get {app.name} on Google Play
              </Button>
            )}
          </div>
        </Reveal>
      </Section>

      {related.length > 0 && (
        <Section className="bg-muted/30">
          <Reveal>
            <SectionHeading eyebrow="Explore more" title="Features behind this app" align="left" />
          </Reveal>
          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.05}>
            {related.map((f) => {
              const a = getFeatureAccent(f.accent);
              return (
                <RevealItem key={f.slug}>
                  <Link
                    href={`/features/${f.slug}`}
                    className="group flex h-full flex-col rounded-xl border bg-card p-5 transition-shadow hover:shadow-lg"
                  >
                    <div className={`flex size-9 items-center justify-center rounded-lg text-white ${a.bg}`}>
                      <f.icon className="size-4" />
                    </div>
                    <h3 className="mt-3 text-sm font-semibold">{f.name}</h3>
                    <span className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
                      View
                      <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>
          <Reveal>
            <p className="mt-10 text-sm text-muted-foreground">
              Other apps:{" "}
              {otherApps.map((o, i) => (
                <span key={o.slug}>
                  {i > 0 && " · "}
                  <Link href={`/apps/${o.slug}`} className="font-medium text-primary hover:underline">
                    {o.name}
                  </Link>
                </span>
              ))}
            </p>
          </Reveal>
        </Section>
      )}

      <CtaSection />
    </>
  );
}

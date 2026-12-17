import Image from "next/image";
import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/marketing/section";
import { CtaSection } from "@/components/marketing/cta-section";
import { Hero } from "@/components/marketing/hero";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { DotField } from "@/components/marketing/graphics/dot-field";
import { team } from "@/lib/team";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { apps } from "@/lib/apps";
import { Target, Layers, ShieldCheck } from "lucide-react";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${siteConfig.url}/about#page`,
  url: `${siteConfig.url}/about`,
  name: "About WLYL (We Learn You Learn)",
  inLanguage: "en-IN",
  isPartOf: { "@id": `${siteConfig.url}/#website` },
  about: { "@id": `${siteConfig.url}/#organization` },
  mainEntity: { "@id": `${siteConfig.url}/#organization` },
};

const glance = [
  { label: "What it is", value: "A school management platform and school ecosystem" },
  { label: "Who uses it", value: "School admins, teachers, students and parents" },
  { label: "Where", value: "CBSE and State Board schools across India" },
  { label: "How", value: "Web portals plus parent, teacher and student apps on Google Play" },
];

export const metadata: Metadata = {
  title: "About WLYL (We Learn You Learn) — who we are",
  description:
    "About WLYL (We Learn You Learn): one school ecosystem for admins, teachers, students and parents in India, with web portals and parent, teacher and student apps.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

const values = [
  {
    n: "01",
    icon: Target,
    title: "Built for how Indian schools actually run",
    description:
      "CBSE and State Board curricula, offline-capable attendance, and workflows shaped around a real school day — not a generic template stretched to fit.",
  },
  {
    n: "02",
    icon: Layers,
    title: "One system, not five disconnected tools",
    description:
      "Admins, teachers, students and parents working off the same data means information entered once is correct everywhere, automatically.",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "Security as an ongoing discipline",
    description:
      "Every school's data is isolated by design, and access control is reviewed as new features ship — not treated as a box to tick once.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero
        eyebrow="About WLYL"
        title="One platform, built for schools first"
        description="WeLearnYouLearn started with a simple observation: schools juggle attendance registers, fee ledgers, and syllabus tracking across tools that don't talk to each other. We built one that does."
        variant="cool"
      />

      {/* Who we are — the short introduction search results and new visitors need */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              What is WLYL?
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              WLYL, short for We Learn You Learn, is a school management
              platform for Indian schools. The school office runs attendance,
              fees, expenses, exams and marks, syllabus, the library and the
              calendar in one place. Teachers, students and parents each get
              their own portal and app on the same data, so attendance marked by a
              teacher shows up for the parent straight away.
            </p>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2" stagger={0.06}>
            {glance.map((g) => (
              <RevealItem key={g.label}>
                <div className="h-full rounded-xl border bg-card p-5">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {g.label}
                  </p>
                  <p className="mt-2 font-medium">{g.value}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal>
            <p className="mt-8 text-muted-foreground">
              See the{" "}
              {apps.map((a, i) => (
                <span key={a.slug}>
                  {i > 0 && (i === apps.length - 1 ? " and " : ", ")}
                  <Link href={`/apps/${a.slug}`} className="font-medium text-primary hover:underline">
                    {a.audience.toLowerCase().replace(/s$/, "")} app
                  </Link>
                </span>
              ))}
              , or{" "}
              <Link href="/features" className="font-medium text-primary hover:underline">
                every feature
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission — large pull-quote, not a card */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <DotField className="pointer-events-none absolute -right-8 -top-8 h-64 w-64 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal>
            <p className="flex items-center gap-2 text-sm font-semibold text-primary">
              <span className="h-px w-4 bg-primary/50" />
              Mission
            </p>
            <p className="mt-6 text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.25] text-balance">
              Admins, teachers, students and parents each need something
              different from a school&apos;s day-to-day —{" "}
              <span className="text-muted-foreground">
                but they all need it to be the same underlying truth.
              </span>{" "}
              That&apos;s the problem we&apos;re solving.
            </p>
          </Reveal>
        </div>
      </section>

      {/* How we build — numbered editorial list */}
      <section className="border-t bg-muted/30 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="flex items-center gap-2 text-sm font-semibold text-primary">
              <span className="h-px w-4 bg-primary/50" />
              What we believe
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              How we build
            </h2>
          </Reveal>

          <RevealGroup className="mt-16 grid gap-x-12 gap-y-14 lg:grid-cols-3" stagger={0.1}>
            {values.map((v) => (
              <RevealItem key={v.n}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-primary/50">
                    {v.n}
                  </span>
                  <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <v.icon className="size-4" />
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  {v.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Section>
        <Reveal>
          <SectionHeading eyebrow="Team" title="The people behind it" />
        </Reveal>
        <RevealGroup
          className="mt-12 grid gap-6 sm:grid-cols-3 max-w-3xl mx-auto"
          stagger={0.1}
        >
          {team.map((member) => (
            <RevealItem key={member.name} className="text-center">
              <div className="mx-auto size-28 overflow-hidden rounded-full ring-1 ring-border transition-transform hover:scale-105">
                <Image
                  src={member.photo}
                  alt={member.name}
                  width={112}
                  height={112}
                  className="size-full object-cover"
                />
              </div>
              <p className="mt-4 font-medium">{member.name}</p>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <CtaSection
        title="Want to see it in action?"
        description="We’re happy to walk you through the product, whichever side of it you’re interested in."
      />
    </>
  );
}

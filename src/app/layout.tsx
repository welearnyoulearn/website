import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.shortName} (We Learn You Learn) — School Management Platform`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — School Management Platform`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — School Management Platform`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const logoUrl = `${siteConfig.url}/logos/WLYL_website_logo_transparent.png`;

// One JSON-LD graph: who we are (Organization), the site's name and its other
// spellings (WebSite, which Google uses for the site name shown in results),
// and the product itself (SoftwareApplication). Each app page adds its own
// MobileApplication entry that points back to these by @id.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      alternateName: siteConfig.alternateNames,
      url: siteConfig.url,
      logo: logoUrl,
      description: siteConfig.description,
      areaServed: "IN",
      ...(siteConfig.sameAs.length > 0 ? { sameAs: siteConfig.sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.name,
      alternateName: siteConfig.alternateNames,
      url: siteConfig.url,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteConfig.url}/#software`,
      name: siteConfig.name,
      alternateName: siteConfig.alternateNames,
      applicationCategory: "EducationalApplication",
      applicationSubCategory: "School management software",
      operatingSystem: "Web, Android",
      url: siteConfig.appUrl,
      mainEntityOfPage: siteConfig.url,
      image: logoUrl,
      description: siteConfig.description,
      publisher: { "@id": `${siteConfig.url}/#organization` },
      featureList: [
        "Admin, teacher, student and parent portals",
        "Attendance tracking",
        "Fee management",
        "Expense management",
        "Exam schedule and marks",
        "Syllabus tracking",
        "Announcements",
        "Digital library",
        "Academic calendar",
        "Report cards",
        "Parent, teacher and student mobile apps with push notifications",
        "Daily quiz and question bank",
        "Teacher chat for student doubts",
        "Daily newspaper for students",
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}

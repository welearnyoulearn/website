export const siteConfig = {
  name: "WeLearnYouLearn",
  shortName: "WLYL",
  // Every way people type the brand. Used in metadata and structured data so
  // searches for "WLYL" or "we learn you learn" match this site.
  alternateNames: ["WLYL", "We Learn You Learn", "WeLearn YouLearn", "welearnyoulearn"],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://welcome.welearnyoulearn.com",
  description:
    "WLYL (We Learn You Learn) is a school management platform for admins, teachers, students and parents. Built for CBSE and State Board schools across India.",
  keywords: [
    "school management software",
    "school management system India",
    "CBSE school software",
    "school ERP",
    "fee management software for schools",
    "expense management software for schools",
    "syllabus tracking software",
    "school attendance system",
    "school portal software",
    "WLYL",
    "We Learn You Learn",
    "WeLearnYouLearn",
    "student management system",
    "student management platform",
    "school ERP software India",
    "school management app for parents",
  ],
};

export type SiteConfig = typeof siteConfig;

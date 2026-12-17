export const siteConfig = {
  name: "WeLearnYouLearn",
  shortName: "WLYL",
  // Every way people type the brand. Used in metadata and structured data so
  // searches for "WLYL" or "we learn you learn" match this site.
  alternateNames: ["WLYL", "We Learn You Learn", "WeLearn YouLearn", "welearnyoulearn"],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://welcome.welearnyoulearn.com",
  // The product itself, where schools, teachers, students and parents sign in.
  appUrl: "https://www.welearnyoulearn.com",
  // Official profiles (LinkedIn, Instagram, YouTube, Google Play developer page).
  // Add each real profile URL here; they go into the Organization structured
  // data as sameAs, which helps Google tie them to WLYL.
  sameAs: [
    "https://play.google.com/store/apps/dev?id=5151259747250440877",
    "https://play.google.com/store/apps/details?id=com.welearnyoulearn.wlyl",
    "https://play.google.com/store/apps/details?id=com.welearnyoulearn.teacher",
    "https://play.google.com/store/apps/details?id=com.welearnyoulearn.student",
  ] as string[],
  description:
    "WLYL (We Learn You Learn) is a complete school ecosystem: school management software with admin, teacher, student and parent portals and apps. Built for CBSE and State Board schools across India.",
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
    "WLYL parent app",
    "WLYL teacher app",
    "WLYL student app",
    "about WLYL",
    "school ecosystem",
    "school ecosystem platform",
    "school management app",
    "school app India",
    "student app",
    "teacher app",
    "parent app",
    "parent teacher communication app",
    "student teacher parent app",
    "daily quiz for students",
    "report card software",
    "school ERP for CBSE and State Board",
  ],
};

export type SiteConfig = typeof siteConfig;

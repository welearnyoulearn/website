import type { LucideIcon } from "lucide-react";
import { Users, GraduationCap, BookOpen } from "lucide-react";
import type { FeatureDetail } from "@/lib/features";

export type WlylApp = {
  slug: string;
  icon: LucideIcon;
  accent: FeatureDetail["accent"];
  name: string;
  audience: string;
  // Page title and meta description: each app page gets its own, so search
  // results show them as separate pages under the main site.
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  summary: string;
  bullets: string[];
  // Google Play listing. Without one the page says to ask the school, and the
  // structured data carries no download link.
  playStoreUrl?: string;
  // Features listed in structured data (short phrases).
  featureList: string[];
  relatedFeatures: string[];
};

export const apps: WlylApp[] = [
  {
    slug: "parent-app",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.welearnyoulearn.wlyl",
    icon: Users,
    accent: "parent",
    name: "WLYL Parent App",
    audience: "Parents",
    seoTitle: "WLYL Parent App — attendance, fees and results for parents",
    seoDescription:
      "WLYL Parent App on Google Play: your child's attendance, fees, exams and mark sheets, calendar and school notices from WLYL (We Learn You Learn), in English or Telugu.",
    tagline: "Your child's school day, on your phone",
    summary:
      "Parents see attendance, fees, exam results, the calendar and school notices for each of their children, and get a push alert when something new arrives.",
    bullets: [
      "Attendance for every day, as soon as the teacher marks it",
      "Fees due, fees paid and receipts",
      "Exam schedule, marks and mark sheets",
      "Academic calendar, syllabus progress and library",
      "Push notifications for results, exams and messages. Absence emails on the day.",
      "Parents with more than one child switch between them in the header",
      "Available in English and Telugu",
      "Stays signed in until the parent logs out or changes their password",
    ],
    featureList: [
      "Attendance",
      "Fee status and receipts",
      "Exam marks and mark sheets",
      "Academic calendar",
      "Push notifications",
      "English and Telugu",
    ],
    relatedFeatures: ["attendance", "fee-management", "exam-marks", "mobile-apps"],
  },
  {
    slug: "teacher-app",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.welearnyoulearn.teacher",
    icon: BookOpen,
    accent: "teacher",
    name: "WLYL Teacher App",
    audience: "Teachers",
    seoTitle: "WLYL Teacher App — marks, syllabus and student doubts",
    seoDescription:
      "WLYL Teacher App on Google Play: mark attendance, enter exam marks, track the syllabus and answer student doubts in WLYL (We Learn You Learn), with push alerts.",
    tagline: "The classroom work that follows you home",
    summary:
      "Teachers handle marks, results, the exam schedule and syllabus progress for their classes, and answer student doubts from their phone.",
    bullets: [
      "Mark class attendance in a few taps",
      "Class marks and results, including decimal marks",
      "Exam schedule for every class they teach",
      "Syllabus progress, chapter by chapter",
      "Student doubts in one place (teacher chat is in review)",
      "Push alerts for exams and messages; school notices show in the app",
      "Signing a teacher out from school also stops their phone alerts",
    ],
    featureList: [
      "Attendance marking",
      "Marks entry",
      "Exam schedule",
      "Syllabus tracking",
      "Student doubts",
      "Push notifications",
    ],
    relatedFeatures: ["exam-marks", "syllabus-tracking", "teacher-chat", "mobile-apps"],
  },
  {
    slug: "student-app",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.welearnyoulearn.student",
    icon: GraduationCap,
    accent: "student",
    name: "WLYL Student App",
    audience: "Students",
    seoTitle: "WLYL Student App — results, daily quiz and class updates",
    seoDescription:
      "WLYL Student App on Google Play: results, a daily quiz, questions for teachers, a daily newspaper and class notifications from WLYL (We Learn You Learn).",
    tagline: "Results, a daily quiz and every class update",
    summary:
      "Students check their results, take the daily quiz, ask their teachers questions, read the daily newspaper and get their class notifications.",
    bullets: [
      "Results as soon as the school releases them",
      "A daily quiz drawn from the question bank (pilot)",
      "Questions for teachers, answered in the app",
      "A daily newspaper written for students",
      "Class notifications with push alerts",
      "The school controls whether students can sign in",
    ],
    featureList: [
      "Results",
      "Daily quiz",
      "Questions for teachers",
      "Daily newspaper",
      "Push notifications",
    ],
    relatedFeatures: ["daily-quiz", "daily-newspaper", "teacher-chat", "mobile-apps"],
  },
];

// The WLYL developer page on Google Play, listing all three apps.
export const playDeveloperUrl =
  "https://play.google.com/store/apps/dev?id=5151259747250440877";

export function getApp(slug: string) {
  return apps.find((a) => a.slug === slug);
}

import type { shikhoImages } from "./shikho-images";

export const shikhoCaseStudy = {
  title: "Shikho App Redesign",
  eyebrow: "Product Design · EdTech · 2026",
  headline: "One home. Many learning journeys.",
  introduction: "Redesigning Shikho’s mobile homepage into an adaptive learning experience that helps students discover, continue and manage their learning through a centralized component architecture.",
  metadata: [
    ["Role", "Product Designer"],
    ["Product", "Shikho"],
    ["Platform", "Mobile App"],
    ["Year", "2026"],
  ],
  context: [
    "For Shikho students, the homepage is the starting point for learning. It connects classes, subjects, practice activities, academic progress and essential learning tools.",
    "But not every student arrives with the same intention or access. Some are exploring Shikho for the first time, some are actively enrolled, and others are returning after their trial or subscription has expired.",
    "The redesign needed to accommodate these different contexts without making the experience feel fragmented.",
  ],
  challenge: {
    title: "When everything is useful, the next step still has to be obvious.",
    copy: "Routine, classes, subjects, course progress and supporting tools all belong on the homepage. The challenge was to establish a hierarchy that prioritizes the student’s next useful action while adapting to changes in their learning and access.",
  },
  role: [
    "Defined information hierarchy and content priorities across homepage modules.",
    "Designed contextual homepage experiences for different learning and access conditions.",
    "Shaped interaction behavior, user journeys and conditional UI states.",
    "Established centralized, reusable component-level patterns for the homepage redesign.",
    "Collaborated with Product and Engineering to align design decisions with implementation requirements.",
  ],
  outcome: [
    "The homepage redesign shipped as part of the redesigned Shikho app, bringing daily learning, academic progress and supporting tools together into a more coherent starting point for students.",
    "The broader design work established a reusable foundation for multiple learning contexts, access conditions and exceptional states. The component audit documents the scope of that foundation.",
  ],
} as const;

export type ShikhoFigure = readonly [asset: keyof typeof shikhoImages, label: string, description?: string];

export const homepageContexts = [
  ["free", "Free User", "Discover learning content and explore the value of Shikho."],
  ["paid", "Paid User", "Continue learning through routine, subjects and academic progress."],
  ["trial", "Trial User", "Experience premium learning with visible trial status."],
  ["expired", "Trial Expired User", "Retain learning context with a pathway to regain access."],
  ["installment", "Installment Expired", "Understand outstanding payments and how to restore access."],
  ["complimentary", "Complimentary Course User", "Access additional learning opportunities with relevant course guidance."],
  ["unenrolled", "Not Enrolled in Current Quarter", "Understand available progress and enrollment requirements."],
] as const satisfies readonly ShikhoFigure[];

export const homepageHierarchy = [
  ["orientation", "Orientation", "Course context, identity and relevant prompts."],
  ["home-routine", "Routine", "Today’s learning activities and the upcoming schedule."],
  ["home-subjects", "Priority Subjects", "Personalized continuation of ongoing study."],
  ["home-progress", "Course Progress", "Academic progress and quarter availability."],
  ["home-tools", "Supporting Tools", "Additional learning resources and features."],
] as const satisfies readonly ShikhoFigure[];

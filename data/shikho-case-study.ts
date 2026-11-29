import type { shikhoImages } from "./shikho-images";

export const shikhoCaseStudy = {
  title: "Shikho App Redesign",
  eyebrow: "Product Design · EdTech · 2026",
  headline: "One home. Many learning journeys.",
  introduction: "Redesigning Shikho’s mobile homepage so students can discover, continue and manage their learning as their needs and access change.",
  metadata: [
    ["Role", "Product Designer"],
    ["Product", "Shikho"],
    ["Platform", "Mobile App"],
    ["Year", "2026"],
  ],
  context: [
    "For Shikho students, the homepage is the starting point for learning. It connects classes, subjects, practice activities, academic progress and essential learning tools.",
    "New students arrive to explore, enrolled students come to learn, and returning students may find their access has changed. The homepage needed to prioritize the next useful action while staying familiar across those conditions.",
  ],
  challenge: "When everything is useful, the next step still has to be obvious.",
  contribution: "I defined the homepage hierarchy, designed the contextual journeys and interaction states, and established reusable components. I worked with Product and Engineering to align the designs with implementation.",
  outcome: [
    "The homepage redesign shipped as part of the redesigned Shikho app, bringing daily learning, academic progress and supporting tools together into a more coherent starting point for students.",
    "The broader design work established a reusable foundation for multiple learning contexts, access conditions and exceptional states. The component audit documents the scope of that foundation.",
  ],
} as const;

export const shikhoDesignScope = [
  ["Component sets", 41],
  ["Designed variants", 255],
  ["Homepage contexts", 7],
] as const;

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
  ["home-routine", "Daily routine", "Today’s learning activities and the upcoming schedule."],
  ["home-subjects", "Priority subjects", "Personalized continuation of ongoing study."],
  ["home-progress", "Course progress", "Academic progress and quarter availability."],
  ["home-tools", "Supporting tools", "Additional learning resources and features."],
] as const satisfies readonly ShikhoFigure[];

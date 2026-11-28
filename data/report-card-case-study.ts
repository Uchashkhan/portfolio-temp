import type { reportCardImages } from "./report-card-images";

export type ReportFigure = readonly [asset: keyof typeof reportCardImages, title: string, description?: string];

export const reportCardCaseStudy = {
  title: "Shikho Report Card Revamp",
  eyebrow: "Product Design · EdTech · 2026",
  headline: "Beyond the score.",
  introduction: "Transforming academic performance into understandable, actionable insights that help students recognize their progress, identify learning gaps and understand what to do next.",
  metadata: [
    ["Role", "Product Designer"],
    ["Product", "Shikho"],
    ["Platform", "Mobile App"],
    ["Year", "2026"],
  ],
  context: "Academic performance reflects both exam results and how students participate in learning across subjects and chapters. Shikho’s Report Card brings these signals together so students can understand where they stand and where to focus next.",
  challenge: {
    title: "A score alone doesn’t tell the whole story.",
    copy: "Students need to understand what contributes to their performance, where they can improve and what to do next. The challenge was to make those answers easy to find on a mobile screen.",
  },
  role: [
    "Redesigned the Report Card’s information architecture and performance reporting.",
    "Structured academic information across overall, subject and chapter levels.",
    "Designed ways to present scores, ranks, grades and learning progress.",
    "Designed comparative charts and interactions for exploring data points.",
    "Connected academic insights with learning recovery pathways.",
    "Designed reusable UI patterns and supporting exceptional states.",
    "Worked with Product and Engineering to prepare the experience for launch.",
  ],
  outcome: "The redesigned Report Card launched in the Shikho app. It brings academic performance, learning progress and relevant next actions into one experience, so students can move from reviewing their results to deciding what to work on.",
} as const;

export const reportAnatomy = [
  ["score", "Overall performance", "How am I doing?"],
  ["progress", "Learning progress", "What contributes to my performance?"],
  ["attention", "Areas requiring attention", "What should I focus on?"],
  ["subjects", "Subject performance", "Where am I strong or struggling?"],
  ["activity", "Learning activities", "How have I engaged with available resources?"],
  ["overall-trend", "Performance trends", "How has my learning changed over time?"],
] as const satisfies readonly ReportFigure[];

export const reportLevels = [
  ["overall", "01 · Overall performance", "See overall score, class rank and the signals behind them. The report also surfaces subject performance and learning trends."],
  ["subject", "02 · Subject performance", "See the subject’s score, rank, exam results and class completion. Chapter categories show where to look next."],
  ["chapter", "03 · Chapter performance", "Understand the score, rank and grade. Then inspect the exam, learning activity and topics that need attention."],
] as const satisfies readonly ReportFigure[];

export const reportGraph = [
  ["default", "Single quarter", "The solid blue line gives students a baseline for the selected metric."],
  ["dropdown", "Choose a quarter", "The comparison menu keeps the current metric in context while students pick another quarter."],
  ["comparison", "Compare performance", "The dashed line distinguishes the comparison quarter from the current quarter."],
  ["comparetip", "Inspect a data point", "A tooltip brings the two values and their difference together for the selected week."],
  ["end", "Navigate the timeline", "Horizontal navigation reveals later weeks while using the same axes and metric."],
] as const satisfies readonly ReportFigure[];

export const reportGraphDetails = [
  ["ytd", "Year to date", "The consolidated view uses monthly labels."],
  ["live", "Live progress", "The current line ends at the latest available point."],
  ["livecompare", "Live comparison", "The comparison line can extend past the current period’s available points."],
  ["tooltip", "Single-quarter tooltip", "A selected week reveals its value."],
  ["scroll", "Timeline start", "The indicator shows that later weeks are available."],
] as const satisfies readonly ReportFigure[];

export const reportPathways = [
  { entry: "missedentry", destination: "missed", title: "Missed classes", description: "Identify missed activities and open an available class recording." },
  { entry: "weakentry", destination: "weak", title: "Key weak areas", description: "Find topics that need attention and open relevant learning resources." },
  { entry: "videoentry", destination: "video", title: "Recommended videos", description: "Open suggested videos directly from the report." },
] as const;

export const grades = [
  ["A+", "80–100"],
  ["A", "70–79"],
  ["A−", "60–69"],
  ["B", "50–59"],
  ["C", "40–49"],
  ["D", "33–39"],
  ["F", "0–32"],
] as const;

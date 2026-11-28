import type { ShikhoFigure } from "./shikho-case-study";

export const routineVariants = [
  ["routine-basic", "Class · No action · Incomplete"],
  ["routine-done", "Class · No action · Completed"],
  ["routine-with-action", "Class · With action · Incomplete"],
  ["routine-test", "Model test · No action · Incomplete"],
  ["routine-homework", "Homework · Default action"],
] as const satisfies readonly ShikhoFigure[];

export const quarterVariants = [
  ["quarter-complete-card", "Quarter completed", "The quarter is complete. Students can revisit it."],
  ["quarter-running-card", "Quarter running", "Students can see and continue their current progress."],
  ["quarter-timed-card", "Running with time remaining", "A warning adds urgency to an ongoing quarter."],
  ["quarter-upcoming-card", "Upcoming · Enrolled", "Students can see the upcoming quarter they’re enrolled in."],
  ["quarter-locked-card", "Upcoming · Not enrolled", "An enrollment action explains how to gain access."],
] as const satisfies readonly ShikhoFigure[];

export const heroVariants = [
  ["hero-paid", "Paid"],
  ["hero-free", "Free"],
  ["hero-no-focus", "Without Focus Hub"],
  ["hero-premium", "Premium Tag"],
  ["hero-search", "With Search"],
] as const satisfies readonly ShikhoFigure[];

export const paymentVariants = [
  ["trial-clock", "Trial countdown", "Shows remaining trial time and an enrollment action."],
  ["trial-ended", "Trial expired", "Explains that the trial ended and offers enrollment."],
  ["installment-ended", "Installment expired", "Identifies the overdue installment and offers payment."],
  ["program-extension", "Program extension · 45 days remaining", "Surfaces an option to extend access."],
  ["trial-extension", "Trial extension", "Communicates additional trial access."],
] as const satisfies readonly ShikhoFigure[];

export const ecosystem = [
  {
    title: "Signals for the learning day",
    items: [
      ["day-cards", "Day selection"],
      ["activity-stages", "Activity states"],
      ["chapter-cards", "Chapter activities"],
    ],
  },
  {
    title: "Progress and discovery",
    items: [
      ["subject-progress-set", "Subject chapter progress · Core set"],
      ["expanded-progress-set", "Subject chapter progress · Expanded set"],
      ["subject-variants", "Priority subject cards"],
      ["discovery-set", "Discovery modules"],
    ],
  },
] as const satisfies readonly { title: string; items: readonly ShikhoFigure[] }[];

export const reuseContexts = ["Paid", "Free", "Trial", "Trial expired", "Installment expired", "Complimentary", "Not enrolled"] as const;

type ReuseRow = readonly [family: string, ...presence: boolean[]] & { length: 8 };
export const reuseMatrix = [
  ["Hero", true, true, true, true, true, true, true],
  ["Home widgets", true, true, true, true, true, true, true],
  ["Bottom navigation", true, true, true, true, true, true, true],
  ["Quarter progress", true, false, true, true, true, true, true],
  ["Day cards", true, false, true, true, true, false, false],
  ["Routine cards", true, false, true, true, true, false, false],
  ["Priority subjects", true, false, true, true, true, false, false],
  ["Payment banners", false, false, true, true, true, false, false],
  ["Focus Hub", true, false, true, false, false, false, false],
] as const satisfies readonly ReuseRow[];

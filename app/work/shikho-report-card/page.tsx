import type { Metadata } from "next";
import { CursorController } from "@/components/CursorController";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionController } from "@/components/MotionController";
import { ReportCardCaseStudy } from "@/components/work/ReportCardCaseStudy";

export const metadata: Metadata = { title: "Shikho Report Card Revamp — Uchash Khan", description: "A Shikho product design case study connecting academic performance, learning gaps and next actions." };

export default function ShikhoReportCardPage() {
  return <><MotionController /><CursorController /><a className="skip-link" href="#main-content">Skip to main content</a><Header /><ReportCardCaseStudy /><Footer /></>;
}

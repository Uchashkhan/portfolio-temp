import type { ReactNode } from "react";
import Image from "next/image";
import {
  grades, reportAnatomy, reportCardCaseStudy, reportGraph, reportGraphDetails,
  reportLevels, reportPathways, type ReportFigure,
} from "@/data/report-card-case-study";
import { reportCardImages } from "@/data/report-card-images";
import { projects } from "@/data/projects";
import styles from "./ReportCardCaseStudy.module.css";

function Figure({ item, preload = false, sizes = "(max-width: 620px) 84vw, (max-width: 1000px) 45vw, 410px" }: {
  item: ReportFigure;
  preload?: boolean;
  sizes?: string;
}) {
  const [asset, title, description] = item;
  const [width, height] = reportCardImages[asset];
  return (
    <figure className={styles.figure}>
      <Image src={`/projects/report-card-case/study/${asset}.webp`} alt={`Shikho Report Card design detail showing ${title.toLowerCase()}`} width={width} height={height} preload={preload} sizes={sizes} />
      <figcaption><strong>{title}</strong>{description && <p>{description}</p>}</figcaption>
    </figure>
  );
}

function Figures({ items }: { items: readonly ReportFigure[] }) {
  return items.map((item) => <Figure key={item[0]} item={item} />);
}

function Chapter({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="page-shell">
      <header className={styles.chapter}><span className="eyebrow">Chapter {number}</span><h2 id={id}>{title}</h2></header>
      {children}
    </section>
  );
}

function Story({ id, label, title, copy, children, level = 3 }: {
  id: string; label: string; title: string; copy: string; children: ReactNode; level?: 2 | 3;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <section className={styles.story} aria-labelledby={id}>
      <header className={styles.lead} data-reveal="copy">
        <div><p className="eyebrow">{label}</p><Heading id={id}>{title}</Heading></div>
        <p>{copy}</p>
      </header>
      {children}
    </section>
  );
}

function Understand() {
  return (
    <Chapter id="report-understand" number="01" title="Understand">
      <Story id="report-hierarchy" label="Information hierarchy" title="Make performance understandable." copy="The report leads with a few key indicators, then introduces learning progress, areas that need attention, subject results and trends. Each layer answers a different student question.">
        <ol className={styles.anatomy} data-reveal="frame">
          {reportAnatomy.map(([asset, label, question], index) => (
            <li key={asset}>
              <div><span className="eyebrow">{String(index + 1).padStart(2, "0")} · {label}</span><h4>{question}</h4></div>
              <Figure item={[asset, label]} />
            </li>
          ))}
        </ol>
        <details className={styles.details}>
          <summary>See an alternative assessment configuration</summary>
          <Figure item={["alternative", "Documented assessment alternative", "The overview pairs exam performance and class completion with score and rank."]} />
        </details>
      </Story>

      <Story id="report-scoring" label="Scoring transparency" title="Make the numbers mean something." copy="Students can open contextual information sheets to see how scores, ranks and grades are determined. The main report separates examination performance and class completion, so the two inputs are visible before students read the calculation.">
        <div className={styles.scoring}>
          <div>
            <p className="eyebrow">Subject and chapter scoring</p>
            <div className={styles.formula}>
              <div><strong>50%</strong><span>Chapter exam score</span></div>
              <span aria-hidden="true">+</span>
              <div><strong>50%</strong><span>Class completion</span></div>
            </div>
            <p className={styles.formulaResult}>Two equally weighted inputs for the combined score.</p>
            <dl className={styles.notes}>
              <div><dt>Overall score</dt><dd>The average of subject scores.</dd></div>
              <div><dt>Rank</dt><dd>Based on the relevant combined performance score.</dd></div>
              <div><dt>Class completion</dt><dd>Attending a live class or watching its recording counts.</dd></div>
            </dl>
            <Figure item={["progress", "The two inputs as shown in the report"]} />
          </div>
          <Figure item={["calculation", "Original calculation sheet", "The example values in the Figma screens illustrate the interface. The formula above follows the documented rules."]} />
        </div>
        <details className={styles.details}>
          <summary>Read the original scoring documentation</summary>
          <div className={styles.grid3}><Figures items={[["explanation", "Score, rank and grade"], ["subjectinfo", "Subject score and performance categories"], ["chapterinfo", "Chapter scoring and grades"]]} /></div>
        </details>
      </Story>

      <Story id="report-categories" label="Performance categories" title="Make academic differences visible." copy="Labels and grouping help students scan for strengths and areas that need attention. Subject rows lead to detailed results, while chapter groups collect topics by performance.">
        <div className={styles.categories}>
          <div>
            <dl className={styles.legend}>
              <div><dt>Good</dt><dd>80% and above</dd></div>
              <div><dt>Moderate</dt><dd>60–79%</dd></div>
              <div><dt>Needs improvement</dt><dd>Below 60%</dd></div>
            </dl>
            <table className={styles.grades}>
              <caption>Documented chapter grading scale</caption>
              <thead><tr><th scope="col">Grade</th><th scope="col">Score range</th></tr></thead>
              <tbody>{grades.map(([grade, range]) => <tr key={grade}><th scope="row">{grade}</th><td>{range}</td></tr>)}</tbody>
            </table>
            <p className={styles.note}>The thresholds come from the rules documentation. Some example scores in the original designs do not align with their displayed categories.</p>
          </div>
          <Figures items={[["subject-rows", "Subject performance rows"], ["categories", "Chapter performance groups"]]} />
        </div>
      </Story>
    </Chapter>
  );
}

function Explore() {
  return (
    <Chapter id="report-explore" number="02" title="Explore">
      <Story id="report-levels" label="Information architecture" title="From the big picture to the smallest detail." copy="The report reveals detail in three steps. Students start with the overall result, open a subject, then inspect a chapter. Scores, rank and progress retain familiar labels as the level of detail changes.">
        <div className={styles.levels} data-reveal="frame"><Figures items={reportLevels} /></div>
      </Story>

      <Story id="report-periods" label="Academic time periods" title="Understand progress in the right context." copy="The selected period tells students what the report covers. A quarter uses weekly chart labels. The consolidated view uses months to cover a longer academic period. Enrollment feedback explains when a quarter’s results are unavailable.">
        <div className={styles.periods}>
          <div><Figure item={["quarter-selector", "A selected academic quarter"]} /><Figure item={["enrolled", "Weekly progress for an enrolled quarter"]} /></div>
          <div><Figure item={["all-selector", "Consolidated view of all quarters"]} /><Figure item={["ytd", "Year-to-date progress by month"]} /></div>
          <aside><Figure item={["unenrolled", "Feedback for a quarter without enrollment"]} /></aside>
        </div>
      </Story>

      <Story id="report-trends" label="Data visualization & interaction" title="Progress is a journey, not a single number." copy="The trend view lets students switch between class completion and exam scores, compare quarters and inspect a specific point. Horizontal navigation makes room for the learning timeline on mobile.">
        <div className={styles.graphStage} data-reveal="frame">
          <Figure item={["comparison", "Quarter comparison"]} sizes="(max-width: 620px) 84vw, 560px" />
          <div>
            <p className="eyebrow">Reading the comparison</p>
            <ul className={styles.graphKey}>
              <li><span aria-hidden="true" />Current quarter · solid blue</li>
              <li><span aria-hidden="true" />Comparison quarter · dashed accent</li>
            </ul>
            <p>The current and comparison quarters share a scale. Selecting a point reveals the underlying values for that week.</p>
            <Figure item={["comparetip", "Selected week showing both values and their difference"]} />
          </div>
        </div>
        <p className={styles.sequenceHint}>Scroll sideways to follow the graph states <span aria-hidden="true">→</span></p>
        <ol className={styles.chartRail} tabIndex={0} aria-label="Five graph interaction states">
          {reportGraph.map((item, i) => <li key={item[0]}><span className="eyebrow">{String(i + 1).padStart(2, "0")}</span><Figure item={item} /></li>)}
        </ol>
        <details className={styles.details}>
          <summary>Explore additional documented graph states</summary>
          <div className={styles.grid3}><Figures items={reportGraphDetails} /></div>
        </details>
      </Story>
    </Chapter>
  );
}

function Improve() {
  return (
    <Chapter id="report-improve" number="03" title="Improve">
      <Story id="report-actions" label="Actionable learning insights" title="Knowing where to improve is only the beginning." copy="The report’s attention area connects three kinds of insight with a place to act. Students can catch up on a missed class, investigate a weak topic or watch a recommended video.">
        <div className={styles.pathways} data-reveal="frame">
          {reportPathways.map(({ entry, destination, title, description }) => (
            <section key={entry} aria-label={title}>
              <h4>{title}</h4><p>{description}</p>
              <Figure item={[entry, "Entry in the Report Card"]} />
              <span className={styles.connector} aria-hidden="true">↓</span>
              <Figure item={[destination, title + " destination"]} />
            </section>
          ))}
        </div>
        <ol className={styles.loop} aria-label="Designed learning loop">
          {["Understand performance", "Identify gaps", "Take action", "Continue learning"].map((step) => <li key={step}>{step}</li>)}
        </ol>
      </Story>

      <Story id="report-weak" label="Weak-topic identification" title="Turn learning gaps into specific next steps." copy="The documented rule flags a topic for attention when its chapter exam score falls below 60%. The experience explains the rule and points students to revision, practice quizzes and relevant learning resources.">
        <div className={styles.weakFlow}>
          <Figures items={[
            ["categories", "Subject performance", "Find chapters that need improvement."],
            ["chapter", "Chapter detail", "Inspect the score, rank and grade."],
            ["chapter-topics", "Topics that need attention", "Find the topics and resources listed in context."],
            ["weak", "Relevant learning content", "Open the resources grouped by topic."],
          ]} />
        </div>
      </Story>

      <Story id="report-recognition" label="Recognition & achievement" title="Make achievement worth celebrating." copy="The leaderboard gives rank a dedicated place and makes a student’s own position easy to find. Ranking filters provide context, while shareable cards present achievements separately from the detailed report.">
        <div className={styles.recognition}>
          <div><Figure item={["podium", "Top-three podium"]} /><Figure item={["personal", "Personal rank and share action"]} /></div>
          <Figure item={["share", "Shareable achievement card"]} />
        </div>
        <div className={styles.recognitionDetails}><Figures items={[["rankfilter", "Ranking filters"], ["profile", "Prompt for a missing profile photo"]]} /></div>
      </Story>
    </Chapter>
  );
}

function SupportingDesign() {
  return (
    <div className="page-shell">
      <Story id="report-patterns" label="Component consistency" title="Different levels of detail. Shared design patterns." copy="The same learning-stat family appears across the report, subject and chapter views. Navigation, quarter selection, activity statistics and graph treatments also recur. Their configurations adapt to the information available at each level." level={2}>
        <div className={styles.patterns}>
          <Figures items={[
            ["progress", "Overall · Two learning statistics"],
            ["subject-stats", "Subject · Three statistics with linear indicators"],
            ["chapter-stats", "Chapter · Two learning statistics"],
            ["zero", "Unavailable period · Shared activity rows with zero recorded activity"],
          ]} />
        </div>
        <details className={styles.details}>
          <summary>Compare reused activity rows and graph treatments</summary>
          <div className={styles.grid3}><Figures items={[
            ["activity", "Overall activity statistics"],
            ["subject-activity", "Subject activity statistics"],
            ["chapter-activity", "Chapter activity statistics"],
            ["default", "Single graph"],
            ["comparison", "Comparison graph"],
          ]} /></div>
        </details>
      </Story>

      <Story id="report-states" label="Designing beyond the ideal state" title="An experience designed for every learning condition." copy="A dash communicates an unavailable result. A zero records no activity. The report also accounts for unpublished rankings, unavailable learning resources and limits on enrollment or access." level={2}>
        <div className={styles.states}>
          <Figures items={[
            ["emptyv1", "Unavailable academic results", "A documented empty-state variation uses placeholders before scores are available."],
            ["zero", "No recorded activity", "Zero counts distinguish inactivity from an unavailable result."],
            ["norank", "Rankings unpublished", "An explanation takes the place of the ranking list."],
            ["locked", "Learning resources with limited access", "The resource stays visible in its topic context."],
            ["payment-recovery", "Payment required to regain access", "A contextual prompt explains the access change and offers a payment action."],
            ["unenrolled", "Quarter without enrollment", "Contextual feedback explains why the report is unavailable."],
          ]} />
        </div>
        <p className={styles.note}>The designs also document empty states for weak topics and recommended videos, and an entry point to archived reports.</p>
      </Story>
    </div>
  );
}

export function ReportCardCaseStudy() {
  const study = reportCardCaseStudy;
  const nextProject = projects.find((project) => project.slug === "cadea-cad-workflows");
  const isExternal = nextProject?.href?.startsWith("http");

  return (
    <main id="main-content" className={`case-study ${styles.report}`}>
      <section className="case-hero page-shell" aria-labelledby="report-title">
        <a className="case-back text-link" href="/#selected-work"><span aria-hidden="true">←</span> Selected work</a>
        <p className="eyebrow case-eyebrow">{study.eyebrow}</p>
        <div className="case-hero-copy">
          <h1 id="report-title">{study.title}</h1>
          <p className="case-hero-headline">{study.headline}</p>
          <p className="case-hero-intro">{study.introduction}</p>
        </div>
        <dl className="case-metadata">{study.metadata.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <div className={styles.hero}>
          <Figure item={["overall", "Overall score, class rank and learning progress"]} preload sizes="(max-width: 620px) 86vw, 460px" />
          <div><Figure item={["subject", "Subject performance"]} /><Figure item={["chapter", "Chapter performance"]} /></div>
          <Figure item={["comparison", "Comparative performance trend"]} />
        </div>
        <dl className={styles.scope} aria-label="Documented design scope">
          <div><dt>Levels of performance detail</dt><dd>3</dd></div>
          <div><dt>Learning recovery pathways</dt><dd>3</dd></div>
          <div><dt>Documented design sections</dt><dd>17</dd></div>
        </dl>
      </section>

      <section className={`case-context page-shell ${styles.context}`} aria-label="Context"><span className="eyebrow">Context</span><p>{study.context}</p></section>
      <section className={`case-challenge page-shell ${styles.challenge}`} aria-labelledby="report-challenge">
        <span className="eyebrow">The core challenge</span><h2 id="report-challenge">{study.challenge.title}</h2><p>{study.challenge.copy}</p>
      </section>

      <Understand />
      <Explore />
      <Improve />
      <SupportingDesign />

      <section className={`case-closing page-shell ${styles.closing}`} aria-label="My role and outcome">
        <div data-reveal="copy"><h2 className="eyebrow">My role</h2><ul>{study.role.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div data-reveal="copy"><h2 className="eyebrow">Outcome</h2><p>{study.outcome}</p></div>
      </section>
      <section className={`page-shell ${styles.reflection}`} aria-labelledby="report-reflection">
        <h2 id="report-reflection">A better Report Card should help students look forward.</h2>
        <p>Scores become useful beyond the moment a result is published when students can see what contributes to them, explore the details and find a learning activity to return to.</p>
      </section>
      <nav className={`case-next page-shell ${styles.next}`} aria-label="Next project">
        <span className="eyebrow">Next project</span>
        {nextProject?.href && <a className="case-next-link" href={nextProject.href} target={isExternal ? "_blank" : undefined} rel={isExternal ? "noopener noreferrer" : undefined}>{nextProject.title} <span aria-hidden="true">→</span></a>}
      </nav>
    </main>
  );
}

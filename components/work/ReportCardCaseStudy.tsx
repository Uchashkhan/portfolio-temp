import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  grades, reportAnatomy, reportCardCaseStudy, reportGraph, reportGraphDetails,
  reportLevels, reportPathways, type ReportFigure,
} from "@/data/report-card-case-study";
import { reportCardImages } from "@/data/report-card-images";
import { projects } from "@/data/projects";
import { ReportCardTrend } from "./ReportCardTrend";
import styles from "./ReportCardCaseStudy.module.css";

function Figure({ item, preload = false, crop, caption = true, sizes = "(max-width: 600px) 84vw, (max-width: 980px) 44vw, 410px" }: {
  item: ReportFigure;
  preload?: boolean;
  crop?: readonly [top: number, height: number];
  caption?: boolean;
  sizes?: string;
}) {
  const [asset, title, description] = item;
  const [width, height] = reportCardImages[asset];
  const cropStyle = crop ? {
    aspectRatio: `${width} / ${crop[1]}`,
    "--image-offset": `${-crop[0] / width * 100}%`,
  } as CSSProperties : undefined;

  return (
    <figure className={styles.figure}>
      <div className={styles.image} style={cropStyle} data-cropped={crop ? true : undefined}>
        <Image src={`/projects/report-card-case/study/${asset}.webp`} alt={`Shikho Report Card design showing ${title.toLowerCase()}`} width={width} height={height} preload={preload} sizes={sizes} />
      </div>
      {caption && <figcaption><strong>{title}</strong>{description && <p>{description}</p>}</figcaption>}
    </figure>
  );
}

function Evidence({ label, children }: { label: string; children: ReactNode }) {
  return <details className={styles.details}><summary>{label}</summary>{children}</details>;
}

function Figures({ items }: { items: readonly ReportFigure[] }) {
  return <div className={styles.evidenceGrid}>{items.map(item => <Figure key={item[0]} item={item} />)}</div>;
}

function Lead({ id, label, title, children, level = 2 }: {
  id: string;
  label?: string;
  title: string;
  children?: ReactNode;
  level?: 2 | 3;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <header className={styles.lead}>
      {label && <p className={`eyebrow ${styles.label}`}>{label}</p>}
      <Heading id={id}>{title}</Heading>
      {children && <p>{children}</p>}
    </header>
  );
}

const anatomyCrops = { score: 233, progress: 231, attention: 206, subjects: 278, activity: 255, "overall-trend": 400 } as const;

function Understand() {
  return (
    <section id="report-understand" className={styles.section} aria-labelledby="report-hierarchy">
      <Lead id="report-hierarchy" label="01 / Understand" title="Make performance understandable.">
        The report leads with a few key indicators. As students scroll, each region answers a different question about their results, learning activity and progress.
      </Lead>
      <div className={styles.anatomyStage}>
        <div className={styles.anatomyIntro}>
          <h3>Report Card anatomy</h3>
          <p>Six regions take students from their overall result to the evidence behind it.</p>
        </div>
        <ol className={styles.anatomy}>
          {reportAnatomy.map(([asset, label, question]) => (
            <li key={asset}>
              <Figure item={[asset, label]} crop={[0, anatomyCrops[asset]]} caption={false} sizes="(max-width: 600px) 48vw, 330px" />
              <div className={styles.callout}><strong>{label}</strong><p>{question}</p></div>
            </li>
          ))}
        </ol>
      </div>
      <Evidence label="See an alternative assessment configuration">
        <Figures items={[["alternative", "Documented assessment alternative", "Exam performance and class completion appear alongside score and rank."]]} />
      </Evidence>

      <div className={styles.subsection}>
        <Lead id="report-scoring" label="Scoring transparency" title="Make the numbers mean something." level={3}>
          The Report Card separates the two inputs and provides contextual explanations for scores, ranks and grades.
        </Lead>
        <div className={styles.scoring}>
          <div className={styles.scoreLogic}>
            <p className={`eyebrow ${styles.label}`}>Subject and chapter scoring</p>
            <div className={styles.formula}>
              <div><strong>50%</strong><span>Chapter exam score</span></div>
              <span aria-hidden="true">+</span>
              <div><strong>50%</strong><span>Class completion</span></div>
            </div>
            <p>Two equally weighted inputs for the combined score.</p>
            <Figure item={["progress", "Learning indicators in the Report Card"]} />
          </div>
          <div className={styles.scoringSheet}>
            <Figure item={["calculation", "Original calculation sheet", "The export contains example values. The weights shown here follow the documented scoring rule."]} />
          </div>
          <dl className={styles.notes}>
            <div><dt>Overall score</dt><dd>The average of subject scores.</dd></div>
            <div><dt>Rank</dt><dd>Based on the relevant combined performance score.</dd></div>
            <div><dt>Class completion</dt><dd>Attending a live class or watching its recording counts.</dd></div>
          </dl>
        </div>
        <Evidence label="Read the original scoring documentation">
          <Figures items={[["explanation", "Score, rank and grade"], ["subjectinfo", "Subject score and performance categories"], ["chapterinfo", "Chapter scoring and grades"]]} />
        </Evidence>
      </div>

      <div className={styles.subsection}>
        <Lead id="report-categories" title="Performance categories" level={3}>
          Subject rows lead to detailed results. Within a subject, grouped chapters help students find strengths and areas that need attention.
        </Lead>
        <div className={styles.categories}>
          <div>
            <h4>Chapter thresholds</h4>
            <dl className={styles.thresholds}>
              <div><dt>Good</dt><dd>80% and above</dd></div>
              <div><dt>Moderate</dt><dd>60–79%</dd></div>
              <div><dt>Needs improvement</dt><dd>Below 60%</dd></div>
            </dl>
            <p className={styles.note}>These thresholds apply to chapter categories. The original mockups contain illustrative scores and colors.</p>
          </div>
          <Figure item={["categories", "Chapters grouped by performance"]} />
          <Figure item={["subject-rows", "Subject performance rows"]} crop={[0, 367]} />
        </div>
        <Evidence label="See the complete A+ to F grading scale">
          <table className={styles.grades}>
            <caption>Documented chapter grading scale</caption>
            <thead><tr><th scope="col">Grade</th><th scope="col">Score (%)</th></tr></thead>
            <tbody>{grades.map(([grade, score]) => <tr key={grade}><th scope="row">{grade}</th><td>{score}</td></tr>)}</tbody>
          </table>
        </Evidence>
      </div>
    </section>
  );
}

function Explore() {
  return (
    <section id="report-explore" className={styles.section} aria-labelledby="report-levels">
      <Lead id="report-levels" label="02 / Explore" title="From the big picture to the smallest detail.">
        Students move from the overall result to a subject and then a chapter. Score, rank and progress stay familiar as the level of detail changes.
      </Lead>
      <ol className={styles.levels} aria-label="Report Card to subject to chapter">
        {reportLevels.map((item, index) => (
          <li key={item[0]}>
            <div className={styles.levelLabel}>{["Report Card", "Subject", "Chapter"][index]}</div>
            <Figure item={item} sizes="(max-width: 600px) 78vw, 360px" />
          </li>
        ))}
      </ol>
      <Evidence label="See subject results, chapter categories and weak topics in each view">
        <Figures items={[["subjects", "Overall view · Subject performance"], ["categories", "Subject view · Chapter categories"], ["chapter-topics", "Chapter view · Topics that need attention"]]} />
      </Evidence>

      <div className={styles.subsection}>
        <Lead id="report-trends" title="Progress is a journey, not a single number." level={3}>
          Students can switch metrics, compare quarters and inspect a specific week. The quarter view uses weeks, while the year-to-date view uses months.
        </Lead>
        <div className={styles.trends}>
          <ReportCardTrend />
          <aside className={styles.trendEvidence}>
            <Figure item={["comparetip", "Original quarter comparison", "The solid blue line shows the current period. A dashed line distinguishes the comparison, and the tooltip shows both values and their difference."]} sizes="(max-width: 830px) 65vw, 300px" />
          </aside>
        </div>
        <Evidence label="Inspect all ten original graph states">
          <Figures items={[...reportGraph, ...reportGraphDetails]} />
        </Evidence>
        <Evidence label="See the original period selectors and enrollment feedback">
          <Figures items={[["quarter-selector", "Selected quarter"], ["all-selector", "Consolidated academic period"], ["enrolled", "Weekly chart for an enrolled quarter"], ["unenrolled", "Feedback for a quarter without enrollment"]]} />
        </Evidence>
      </div>
    </section>
  );
}

function Improve() {
  return (
    <section id="report-improve" className={styles.section} aria-labelledby="report-actions">
      <Lead id="report-actions" label="03 / Improve" title="Knowing where to improve is only the beginning.">
        The attention area connects each learning gap to a place to act. Students can catch up on a missed class, investigate a weak topic or watch a recommended video.
      </Lead>
      <div className={styles.recoveryMap}>
        <div className={styles.entryPoint}>
          <div><h3>Areas requiring attention</h3><p>Three paths start in the Report Card.</p></div>
          <Figure item={["attention", "Report Card attention area"]} caption={false} />
        </div>
        <div className={styles.pathways}>
          {reportPathways.map(({ entry, destination, title, description }, index) => (
            <article key={entry}>
              <h4>{title === "Key weak areas" ? "Weak topics" : title}</h4>
              <p>{description}</p>
              <Figure item={[entry, `${title} entry card`]} caption={false} />
              <span className={styles.connector} aria-hidden="true">↓</span>
              <Figure item={[destination, ["Available class recordings", "Resources grouped by weak topic", "Suggested learning content"][index]]} crop={[0, [441, 478, 455][index]]} />
            </article>
          ))}
        </div>
      </div>
      <ol className={styles.loop} aria-label="Designed learning loop">
        {["Understand performance", "Identify gaps", "Take action", "Continue learning"].map(step => <li key={step}>{step}</li>)}
      </ol>

      <div className={styles.weakTopic}>
        <div>
          <h3>How weak topics are identified</h3>
          <p>A topic is flagged when its chapter exam score falls below <strong>60%</strong>. From that topic, students can find resources for revision, practice quizzes and related learning.</p>
          <p className={styles.routeLine}>Subject performance → Chapter detail → Weak topics → Learning content</p>
        </div>
        <Figure item={["chapter-topics", "Weak-topic grouping inside chapter detail"]} />
      </div>
      <Evidence label="Read the original weak-topic explanation">
        <Figures items={[["weak-rule", "How weak topics are determined", "The explanation spells out the threshold and suggests revision, practice quizzes and learning resources."]]} />
      </Evidence>

      <div className={styles.subsection}>
        <Lead id="report-recognition" title="Make achievement worth celebrating." level={3}>
          The leaderboard gives rank a dedicated place. Filters explain which ranking a student is viewing, and a shareable card presents achievements separately from the detailed report.
        </Lead>
        <div className={styles.recognition}>
          <div>
            <Figure item={["podium", "Top-three leaderboard podium"]} />
            <Figure item={["personal", "Personal rank and share action"]} />
          </div>
          <Figure item={["share", "Shareable achievement card"]} />
        </div>
        <Evidence label="See ranking filters and the missing-profile-picture flow">
          <Figures items={[["rankfilter", "Ranking filters"], ["profile", "Prompt for a missing profile photo"]]} />
        </Evidence>
      </div>
    </section>
  );
}

function SupportingDesign() {
  return (
    <section id="report-supporting" className={styles.section} aria-labelledby="report-patterns">
      <Lead id="report-patterns" label="Supporting design" title="Different levels of detail. Shared design patterns.">
        The Learning Stats family adapts to the information available at each level. Navigation, quarter selection, activity rows and graph treatments also recur.
      </Lead>
      <div className={styles.patterns}>
        <Figure item={["progress", "Overall · Two circular indicators"]} />
        <Figure item={["subject-stats", "Subject · Three linear indicators"]} />
        <Figure item={["chapter-stats", "Chapter · Two circular indicators"]} />
        <Figure item={["emptyv1", "Unavailable result · Placeholder configuration"]} crop={[219, 289]} />
      </div>
      <Evidence label="Compare reused activity rows, quarter selection and graph treatments">
        <Figures items={[
          ["activity", "Overall activity statistics"], ["subject-activity", "Subject activity statistics"], ["chapter-activity", "Chapter activity statistics"],
          ["quarter-selector", "Quarter selection"], ["default", "Single graph"], ["comparison", "Comparison graph"],
        ]} />
      </Evidence>

      <div className={styles.subsection}>
        <Lead id="report-states" title="Unavailable results and zero activity" level={3}>
          A dash communicates an unavailable academic result. A zero records no activity. The design accounts for both, along with resource availability and access changes.
        </Lead>
        <div className={styles.states}>
          <article className={styles.academicStates}>
            <h4>Academic data availability</h4>
            <div>
              <Figure item={["emptyv1", "Unavailable results", "Placeholders appear before scores are available."]} crop={[0, 256]} />
              <Figure item={["zero", "No recorded activity", "Zero remains a meaningful activity count."]} />
            </div>
            <Evidence label="See partial and full report states and unpublished rankings">
              <Figures items={[
                ["partial-note", "Partial report", "The notice explains why activity is available before complete results."],
                ["full-empty", "Report not yet published"],
                ["norank", "Rankings unpublished", "An explanation takes the place of the ranking list."],
              ]} />
            </Evidence>
          </article>
          <article>
            <h4>Learning resource availability</h4>
            <Figure item={["locked", "Restricted learning resources", "A restricted resource remains visible in its topic context."]} crop={[65, 460]} />
            <Evidence label="See empty weak-topic and recommended-video states">
              <Figures items={[["weak-empty", "No weak topics in this subject"], ["video-empty", "No recommended videos yet"]]} />
            </Evidence>
          </article>
          <article>
            <h4>Enrollment and access</h4>
            <Figure item={["unenrolled", "Quarter without enrollment"]} crop={[94, 134]} />
            <Figure item={["payment-recovery", "Payment recovery", "A prompt explains the access change and offers a payment action."]} />
            <Evidence label="See expired trial and historical report access">
              <Figures items={[["expired-banner", "Trial access expired"], ["archived-cta", "Entry point to previous report cards"]]} />
            </Evidence>
          </article>
        </div>
      </div>
    </section>
  );
}

export function ReportCardCaseStudy() {
  const study = reportCardCaseStudy;
  const nextProject = projects.find(project => project.slug === "cadea-cad-workflows");
  const isExternal = nextProject?.href?.startsWith("http");

  return (
    <main id="main-content" className={styles.report}>
      <section className={styles.overview} id="report-overview" aria-labelledby="report-title">
        <Link className={`text-link ${styles.back}`} href="/#selected-work"><span aria-hidden="true">←</span> Selected work</Link>
        <p className={`eyebrow ${styles.label}`}>{study.eyebrow}</p>
        <h1 id="report-title">{study.title}</h1>
        <div className={styles.heroLead}><p>{study.headline}</p><p>{study.introduction}</p></div>
        <dl className="case-metadata">{study.metadata.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <div className={styles.hero}>
          <div className={styles.heroPrimary}>
            <Figure item={["overall", "Overall Report Card"]} preload sizes="(max-width: 600px) 78vw, 420px" />
          </div>
          <div className={styles.heroInsights}>
            <div className={styles.heroGraph}>
              <Figure item={["comparison", "Comparative performance trend"]} crop={[162, 376]} sizes="(max-width: 600px) 78vw, 490px" />
            </div>
            <div className={styles.heroDetails}>
              <Figure item={["subject", "Subject performance"]} crop={[0, 214]} />
              <Figure item={["chapter", "Chapter rank and grade"]} crop={[330, 133]} />
            </div>
          </div>
        </div>
        <div className={styles.scope}>
          <p className={`eyebrow ${styles.label}`}>Documented design scope</p>
          <dl>
            <div><dt>Levels of performance detail</dt><dd>3</dd></div>
            <div><dt>Learning recovery pathways</dt><dd>3</dd></div>
            <div><dt>Documented design sections</dt><dd>17</dd></div>
          </dl>
        </div>
        <nav className={styles.index} aria-label="Report Card case study sections">
          <a href="#report-understand">Understand</a>
          <a href="#report-explore">Explore</a>
          <a href="#report-improve">Improve</a>
          <a href="#report-outcome">Outcome</a>
        </nav>
      </section>

      <section id="report-context" className={`${styles.section} ${styles.challenge}`} aria-labelledby="report-challenge">
        <div><p className={`eyebrow ${styles.label}`}>Context and challenge</p><h2 id="report-challenge">{study.challenge.title}</h2></div>
        <div className={styles.prose}><p>{study.context}</p><p>{study.challenge.copy}</p></div>
      </section>

      <Understand />
      <Explore />
      <Improve />
      <SupportingDesign />

      <section id="report-outcome" className={styles.section} aria-labelledby="report-outcome-title">
        <Lead id="report-outcome-title" title="Contribution and outcome" />
        <div className={styles.closing}>
          <div>
            <h3>My contribution</h3>
            <ul>{study.role.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div><h3>What shipped</h3><p>{study.outcome}</p></div>
        </div>
        <div className={styles.reflection}>
          <h3>A better Report Card should help students look forward.</h3>
          <p>Scores stay useful after a result is published when students can see what contributes to them, explore the details and find a learning activity to return to.</p>
        </div>
        <nav className={`case-next ${styles.next}`} aria-label="Next project">
          <span className="eyebrow">Next project</span>
          {nextProject?.href && <a className="case-next-link" href={nextProject.href} target={isExternal ? "_blank" : undefined} rel={isExternal ? "noopener noreferrer" : undefined}>{nextProject.title} <span aria-hidden="true">→</span></a>}
        </nav>
      </section>
    </main>
  );
}

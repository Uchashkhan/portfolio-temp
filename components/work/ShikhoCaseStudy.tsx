import type { ReactNode } from "react";
import Link from "next/link";
import { ShikhoArchitecture } from "./ShikhoArchitecture";
import { ShikhoExperienceExplorer } from "./ShikhoExperienceExplorer";
import { Visual } from "./ShikhoVisual";
import { homepageHierarchy, shikhoCaseStudy, shikhoDesignScope } from "@/data/shikho-case-study";
import { projects } from "@/data/projects";
import styles from "./ShikhoCaseStudy.module.css";

const study = shikhoCaseStudy;
const anatomyHeights = {
  orientation: 280,
  "home-routine": 208,
  "home-subjects": 248,
  "home-progress": 256,
  "home-tools": 230,
} as const;

function SectionHead({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <header className={styles.sectionHead}>
      <h2 id={id}>{title}</h2>
      {children}
    </header>
  );
}

function LearningExperience() {
  return (
    <section id="learning" className={styles.section} aria-labelledby="learning-title">
      <SectionHead id="learning-title" title="Making the next learning action obvious">
        <p>The active-learning homepage helps students orient themselves, find today’s work and pick up where they left off.</p>
      </SectionHead>

      <div className={styles.anatomy}>
        <header className={styles.anatomyIntro}>
          <h3>Homepage anatomy</h3>
          <p>Five regions of the Paid User homepage, from course orientation to supporting tools.</p>
        </header>
        <ol className={styles.hierarchy}>
          {homepageHierarchy.map(([key, label, description]) => (
            <li key={key}>
              <Visual
                item={[key, label]}
                crop={[0, anatomyHeights[key]]}
                caption={false}
                sizes="(max-width: 540px) 52vw, 310px"
              />
              <div className={styles.callout}><strong>{label}</strong><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </div>

      <article className={`${styles.learningModule} ${styles.routineModule}`}>
        <header>
          <h3>Daily routine</h3>
          <p>The routine puts the learning week up front. Students can open a class or exam directly, check the full schedule or browse by date.</p>
        </header>
        <div className={styles.routineVisuals}>
          <Visual item={["paid", "Routine in the Paid homepage"]} crop={[125, 526]} />
          <div className={styles.enlargement}>
            <Visual item={["home-routine", "Weekly activities and the next class"]} sizes="(max-width: 700px) 85vw, 540px" />
          </div>
        </div>
        <details className={styles.details}>
          <summary>Full routine, calendar and activity details</summary>
          <div className={styles.three}>
            <Visual item={["routine", "Full routine"]} />
            <Visual item={["calendar", "Class calendar"]} />
            <Visual item={["activity-details", "Activity details"]} />
          </div>
        </details>
      </article>

      <article className={`${styles.learningModule} ${styles.subjectModule}`}>
        <header>
          <h3>Priority subjects</h3>
          <p>Students choose and order their subjects. Progress, upcoming exams and current activities help them decide where to resume.</p>
        </header>
        <div className={styles.subjectVisuals}>
          <Visual item={["home-subjects", "Resume a priority subject on Home"]} />
          <Visual item={["selection", "Choose subjects"]} crop={[52, 450]} />
        </div>
        <details className={styles.details}>
          <summary>Subject selection and ordering</summary>
          <div className={styles.pair}>
            <Visual item={["selection", "Choose subjects"]} />
            <Visual item={["confirmation", "Set their order"]} />
          </div>
        </details>
      </article>

      <div className={styles.subsection}>
        <header className={styles.sectionHead}>
          <h3>From homepage to chapter</h3>
          <p>Quarter status sets expectations for access. Students can narrow from course progress to subjects, chapters and the next activity.</p>
        </header>
        <ol className={`${styles.sequence} ${styles.continuity}`}>
          <li><Visual item={["home-progress", "Homepage", "See which quarters are available."]} /></li>
          <li><Visual item={["quarter", "Quarter", "Compare progress across subjects."]} crop={[0, 580]} /></li>
          <li><Visual item={["subject", "Subject", "Browse chapters and learning resources."]} crop={[0, 580]} /></li>
          <li><Visual item={["chapter", "Chapter", "Open an activity and continue learning."]} crop={[0, 580]} /></li>
        </ol>
        <details className={styles.details}>
          <summary>Completed quarter view</summary>
          <div className={styles.quarterDetail}>
            <Visual item={["quarter-finished-screen", "Completed quarter", "Students can still revisit the subject grid after a quarter ends."]} />
          </div>
        </details>
      </div>

      <div className={styles.subsection}>
        <header className={styles.sectionHead}>
          <h3>Contextual interactions</h3>
          <p>The header responds to scrolling, while discovery and Focus Hub give guidance a place in the learning flow.</p>
        </header>
        <article className={styles.module}>
          <div className={styles.inlineHead}>
            <h4>Collapsing header</h4>
            <p>On scroll, the expanded hero gives way to the schedule while essential navigation stays in view. Scrolling back reveals course context again.</p>
          </div>
          <div className={`${styles.three} ${styles.headerStates}`} tabIndex={0} role="group" aria-label="Collapsing header states">
            <Visual item={["expanded", "Expanded", "Course context on arrival."]} crop={[0, 514]} />
            <Visual item={["collapsed", "Collapsed", "More room for the routine."]} crop={[0, 514]} />
            <Visual item={["revealed", "Revealed", "Course context returns on reverse scroll."]} crop={[0, 514]} />
          </div>
        </article>
        <div className={styles.interactionPair}>
          <article className={styles.module}>
            <h4>Guided discovery</h4>
            <p>The four-step tour highlights the tools in place. Students can complete it, postpone it or dismiss it.</p>
            <p className={styles.scrollHint}>Scroll to see all four steps.</p>
            <div className={`${styles.pair} ${styles.discoveryStrip}`} tabIndex={0} role="group" aria-label="Guided discovery steps">
              <Visual item={["classes", "1 · Classes", "Find the class entry point."]} crop={[75, 292]} />
              <Visual item={["quiz", "2 · Practice Quiz", "Open a quiz to practise."]} crop={[75, 292]} />
              <Visual item={["lessons", "3 · Animated Lessons", "Find animated explanations."]} crop={[75, 292]} />
              <Visual item={["ebooks", "4 · Ebooks", "Find reading resources."]} crop={[75, 292]} />
            </div>
            <details className={styles.details}>
              <summary>Tour completion</summary>
              <Visual item={["tour-complete", "The confirmation returns attention to the routine."]} />
            </details>
          </article>
          <article className={`${styles.module} ${styles.focusStates}`}>
            <h4>Focus Hub</h4>
            <p>Focus Hub can surface one action, signal several, confirm completion or give the space back to learning.</p>
            <div className={styles.pair}>
              <Visual item={["focus", "Active"]} crop={[155, 175]} />
              <Visual item={["focus-many", "Multiple"]} crop={[155, 175]} />
              <Visual item={["focus-complete", "Completed"]} crop={[155, 175]} />
              <Visual item={["focus-none", "Inactive"]} crop={[155, 175]} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function ShikhoCaseStudy() {
  const nextProject = projects.find((project) => project.slug === "shikho-report-card");

  return (
    <main id="main-content" className={`page-shell ${styles.study}`}>
      <section id="overview" className={styles.overview} aria-labelledby="shikho-title">
        <Link className={`text-link ${styles.back}`} href="/#selected-work"><span aria-hidden="true">←</span> Selected work</Link>
        <p className={`eyebrow ${styles.eyebrow}`}>{study.eyebrow}</p>
        <h1 id="shikho-title">{study.title}</h1>
        <div className={styles.heroLead}>
          <p>{study.headline}</p>
          <p>{study.introduction}</p>
        </div>
        <dl className={styles.metadata}>
          {study.metadata.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <div className={styles.hero}>
          <Visual item={["free", "Free User"]} crop={[0, 306]} sizes="(max-width: 540px) 37vw, 280px" />
          <Visual item={["paid", "Paid User"]} crop={[0, 655]} sizes="(max-width: 540px) 54vw, 350px" priority />
          <Visual item={["expired-header", "Trial Expired User"]} sizes="(max-width: 540px) 37vw, 280px" />
        </div>
        <div id="design-scope" className={styles.scope}>
          <p className={`eyebrow ${styles.eyebrow}`}>Documented design scope</p>
          <dl>
            {shikhoDesignScope.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </section>

      <nav className={styles.index} aria-label="Case study sections">
        <a href="#overview">Overview</a>
        <a href="#experience">Experience</a>
        <a href="#system">System</a>
        <a href="#outcome">Outcome</a>
      </nav>

      <section id="context" className={`${styles.section} ${styles.challenge}`} aria-labelledby="context-title">
        <div>
          <p className={`eyebrow ${styles.eyebrow}`}>Context and challenge</p>
          <h2 id="context-title">{study.challenge}</h2>
        </div>
        <div className={styles.prose}>
          {study.context.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section id="experience" className={styles.section} aria-labelledby="experience-title">
        <SectionHead id="experience-title" title="One homepage, seven student contexts">
          <p>The shared homepage structure adapts its content, priorities and available actions to each student’s situation.</p>
        </SectionHead>
        <ShikhoExperienceExplorer />
      </section>

      <LearningExperience />
      <ShikhoArchitecture />

      <section id="exceptional-states" className={styles.section} aria-labelledby="states-title">
        <SectionHead id="states-title" title="Exceptional states">
          <p>Empty, interrupted and restricted experiences explain what happened and give students a relevant next action where one is available.</p>
        </SectionHead>
        <div className={styles.stateEditorial}>
          <div className={styles.stateScenes}>
            <Visual item={["no-content", "No content or activity", "An empty state explains why there is nothing to open."]} crop={[76, 330]} />
            <Visual item={["completed", "Course completion", "Completion is acknowledged alongside course progress."]} crop={[0, 330]} />
            <Visual item={["loading", "Loading", "Skeletons preserve the shape of the learning modules."]} crop={[186, 418]} />
          </div>
          <div className={styles.stateSignals}>
            <Visual item={["offline", "Connectivity", "A retry appears in the offline banner."]} crop={[0, 74]} />
            <Visual item={["trial-ended", "Expired access", "The trial-ended banner offers enrollment."]} />
            <Visual item={["installment-ended", "Payment recovery", "The overdue installment banner points to payment."]} />
          </div>
        </div>
        <details className={styles.details}>
          <summary>Supporting empty and recovery screens</summary>
          <div className={styles.stateGrid}>
            <Visual item={["empty", "No scheduled activity"]} />
            <Visual item={["offline", "Offline splash screen"]} />
            <Visual item={["recovery", "Trial recovery options"]} />
            <Visual item={["payment", "Installment payment details"]} />
          </div>
        </details>
      </section>

      <section id="outcome" className={styles.section} aria-labelledby="outcome-title">
        <SectionHead id="outcome-title" title="Contribution and outcome" />
        <div className={styles.pair}>
          <div className={styles.prose}>
            <h3>My contribution</h3>
            <p>{study.contribution}</p>
          </div>
          <div className={styles.prose}>
            <h3>What shipped</h3>
            <p>{study.outcome[0]}</p>
            <p>{study.outcome[1]}</p>
          </div>
        </div>
        <div className={styles.reflection}>
          <h3>The homepage as a decision point</h3>
          <p>What matters to this student right now? What can they access? What should happen next? These questions helped me connect the learning modules through a consistent, adaptable interface.</p>
        </div>
        <nav className={styles.next} aria-label="Next project">
          <span className={`eyebrow ${styles.eyebrow}`}>Next project</span>
          {nextProject?.href && (
            <Link className="case-next-link" href={nextProject.href}>{nextProject.title} <span aria-hidden="true">→</span></Link>
          )}
        </nav>
      </section>
    </main>
  );
}

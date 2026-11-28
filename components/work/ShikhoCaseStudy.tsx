import type { ReactNode } from "react";
import { ShikhoArchitecture } from "./ShikhoArchitecture";
import { Visual } from "./ShikhoVisual";
import { homepageContexts, homepageHierarchy, shikhoCaseStudy, type ShikhoFigure } from "@/data/shikho-case-study";
import { projects } from "@/data/projects";
import styles from "./ShikhoCaseStudy.module.css";

function Sequence({ items, variant = "sequence" }: {
  items: readonly ShikhoFigure[];
  variant?: "sequence" | "compact" | "featured" | "components" | "recovery" | "progress";
}) {
  const scrollable = variant !== "components";
  return (
    <div data-reveal="frame">
      {scrollable && <p className={styles.scrollHint}>Scroll sideways to see all {items.length} views <span aria-hidden="true">→</span></p>}
      <div className={styles[variant]} tabIndex={scrollable ? 0 : undefined} role={scrollable ? "group" : undefined} aria-label={scrollable ? items.map(([, label]) => label).join(", ") : undefined}>
        {items.map((item) => <Visual key={item[0]} item={item} />)}
      </div>
    </div>
  );
}

function Story({ id, label, title, copy, children, subheading = false }: {
  id: string;
  label: string;
  title: string;
  copy: readonly string[];
  children: ReactNode;
  subheading?: boolean;
}) {
  const Heading = subheading ? "h3" : "h2";
  return (
    <section className={`page-shell ${styles.story}`} aria-labelledby={id}>
      <header className={styles.lead} data-reveal="copy">
        <div>
          <p className="eyebrow">{label}</p>
          <Heading id={id}>{title}</Heading>
        </div>
        <div className={styles.prose}>{copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </header>
      {children}
    </section>
  );
}

function ChapterHeading({ id, number, children }: { id: string; number: string; children: ReactNode }) {
  return (
    <header className={`page-shell ${styles.chapter}`}>
      <p className="eyebrow">Chapter {number}</p>
      <h2 id={id}>{children}</h2>
    </header>
  );
}

export function ShikhoCaseStudy() {
  const study = shikhoCaseStudy;
  const nextProject = projects.find((project) => project.slug === "shikho-report-card");

  return (
    <main id="main-content" className={`case-study ${styles.study}`}>
      <section className="case-hero page-shell" aria-labelledby="shikho-title">
        <a className="case-back text-link" href="/#selected-work" data-reveal="copy">
          <span aria-hidden="true">←</span> Selected work
        </a>
        <p className="eyebrow case-eyebrow">{study.eyebrow}</p>
        <div className="case-hero-copy" data-reveal="copy">
          <h1 id="shikho-title">{study.title}</h1>
          <p className="case-hero-headline">{study.headline}</p>
          <p className="case-hero-intro">{study.introduction}</p>
        </div>
        <dl className="case-metadata">
          {study.metadata.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <div className={styles.hero} data-reveal="frame">
          <Visual item={["free", "Free User"]} />
          <Visual item={["paid", "Paid User"]} priority />
          <Visual item={["expired", "Trial Expired User"]} />
        </div>
      </section>

      <div className={`page-shell ${styles.openingScope}`}>
        <p className="eyebrow">Documented design scope</p>
        <dl className={styles.scope}>
          <div><dt>Component sets</dt><dd>41</dd></div>
          <div><dt>Designed variants</dt><dd>255</dd></div>
          <div><dt>Homepage contexts</dt><dd>7</dd></div>
        </dl>
      </div>

      <section aria-labelledby="student-chapter">
        <ChapterHeading id="student-chapter" number="01">Designing for different student realities</ChapterHeading>
        <section className={`case-context page-shell ${styles.context}`} aria-labelledby="shikho-context">
          <h3 id="shikho-context" className="eyebrow">Context</h3>
          <div className={styles.prose}>{study.context.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </section>
        <section className={`case-challenge page-shell ${styles.challenge}`} aria-labelledby="shikho-challenge" data-reveal="copy">
          <span className="eyebrow">The core challenge</span>
          <h3 id="shikho-challenge" className={styles.challengeTitle}>{study.challenge.title}</h3>
          <p>{study.challenge.copy}</p>
        </section>

        <Story id="shikho-adaptive" label="Adaptive homepage" subheading title="Different needs. One familiar experience." copy={[
          "I designed a shared homepage structure that adapts its content, priorities and available actions to the student’s situation.",
          "Active learners can continue studying, new learners can discover what Shikho offers, and students whose access changes can see their status and what to do next.",
        ]}>
          <Sequence items={homepageContexts.slice(0, 3)} variant="featured" />
          <Sequence items={homepageContexts.slice(3)} variant="compact" />
        </Story>

      </section>

      <section aria-labelledby="learning-chapter">
        <ChapterHeading id="learning-chapter" number="02">Making the next learning action obvious</ChapterHeading>
        <Story id="shikho-architecture" label="Information architecture" subheading title="Designed around the next learning action." copy={[
          "The active-learning homepage follows a practical hierarchy. Students orient themselves, see what’s happening today, return to priority subjects and check their progress before exploring supporting tools.",
          "Each module has a distinct purpose and a place in that sequence.",
        ]}>
          <ol className={styles.hierarchy} data-reveal="frame">
            {homepageHierarchy.map(([key, label, description], index) => (
              <li key={key}>
                <div><span className="eyebrow">{String(index + 1).padStart(2, "0")}</span><h4>{label}</h4><p>{description}</p></div>
                <Visual item={[key, label]} />
              </li>
            ))}
          </ol>
        </Story>

        <Story id="shikho-routine" label="Daily learning" subheading title="Putting today’s learning at the front." copy={[
          "The routine provides a compact view of the learning week, making scheduled classes, exams and activity states easier to scan.",
          "From the homepage, students can open the full routine, the calendar or an individual activity without first navigating through a separate content catalogue.",
        ]}>
          <Sequence items={[
            ["home-routine", "Today on the homepage"],
            ["routine", "Full routine", "See scheduled activities and their status."],
            ["calendar", "Class calendar", "Browse the learning schedule by date."],
            ["activity-details", "Activity details", "Open an activity from the schedule."],
          ]} variant="compact" />
          <div className={styles.substory}>
            <header className={styles.lead} data-reveal="copy">
              <h4>Helping students return to what they started.</h4>
              <p>Students can select and order the subjects that matter to them. Progress, upcoming exams and current activities help them see where to resume.</p>
            </header>
            <Sequence items={[
              ["selection", "Choose subjects"],
              ["confirmation", "Set their order"],
              ["home-subjects", "Resume a priority subject on Home"],
            ]} variant="featured" />
          </div>
        </Story>

        <Story id="shikho-continuity" label="Learning continuity" subheading title="From the big picture to the next chapter." copy={[
          "Students can move from overall academic progress into individual quarters, subjects and chapters, with activities and resources available at the relevant level.",
          "A consistent set of status cues shows whether a quarter is completed, ongoing, upcoming or unavailable.",
        ]}>
          <Sequence items={[
            ["home-progress", "Homepage", "See the status of each quarter."],
            ["quarter", "Quarter", "Compare progress across subjects at a glance."],
            ["subject", "Subject", "Browse chapters and learning resources."],
            ["chapter", "Chapter", "Open an activity and continue learning."],
          ]} variant="progress" />
          <div className={styles.tourCompletion}>
            <Visual item={["quarter-finished-screen", "Completed quarter", "The same subject grid remains available after the quarter is complete."]} sizes="(max-width: 620px) 42vw, 250px" />
          </div>
        </Story>

        <Story id="shikho-interaction" label="Interaction design" subheading title="A homepage that makes room for learning." copy={[
          "As students scroll through content, the expanded hero collapses to make room for learning modules while keeping essential navigation in view. Scrolling back reveals the contextual header.",
        ]}>
          <Sequence items={[
            ["expanded", "Expanded", "Course context and guidance are visible on arrival."],
            ["collapsed", "Collapsed", "More of the routine and subject area fits on screen."],
            ["revealed", "Revealed on reverse scroll", "Course context returns above the content."],
          ]} />
        </Story>

        <Story id="shikho-discovery" label="Guidance & discovery" subheading title="Introduce features where they actually live." copy={[
          "The four-step guide introduces Classes, Practice Quiz, Animated Lessons and Ebooks through their homepage entry points. Students can finish the guide, postpone it or dismiss it.",
        ]}>
          <Sequence items={[
            ["classes", "01 · Classes"],
            ["quiz", "02 · Practice Quiz"],
            ["lessons", "03 · Animated Lessons"],
            ["ebooks", "04 · Ebooks"],
          ]} variant="compact" />
          <div className={styles.tourCompletion}>
            <Visual item={["tour-complete", "Discovery complete", "A confirmation marks the end of the guide and returns attention to the routine."]} />
          </div>
          <div className={styles.substory}>
            <header className={styles.lead} data-reveal="copy">
              <h4>Relevant guidance, without unnecessary noise.</h4>
              <p>Focus Hub gives important prompts and next actions a home. It can surface one item or signal that there are several, then give the space back to learning when there’s no active item.</p>
            </header>
            <Sequence items={[
              ["focus", "One active prompt"],
              ["focus-many", "Multiple active prompts"],
              ["focus-complete", "Prompt completed"],
              ["focus-none", "No active prompt"],
            ]} variant="compact" />
          </div>
        </Story>

      </section>

      <section aria-labelledby="architecture-chapter">
        <ShikhoArchitecture />

        <Story id="shikho-recovery" label="Exceptional states" subheading title="The experience when things don’t go as planned." copy={[
          "I designed for days with nothing scheduled, periods of loading or interrupted connectivity, and changes to course access. Each state explains what’s happening and provides a relevant next action where one is available.",
          "These designs cover trial expiration, installment payments, course completion and complimentary access.",
        ]}>
          <Sequence items={[
            ["no-content", "Content unavailable", "An empty state explains why there is nothing to open."],
            ["completed", "Course completed", "The homepage recognizes completion and shows learning progress."],
            ["recovery", "Trial access expired", "Students can review options for regaining access."],
            ["payment", "Installment payment", "Students can see the payment details and how to proceed."],
            ["loading", "Homepage loading", "A skeleton preserves the structure of the learning modules."],
            ["offline", "Offline", "The splash screen explains the connection issue and offers a retry."],
          ]} variant="recovery" />
        </Story>

      </section>

      <section className={`case-closing page-shell ${styles.closing}`} aria-label="My role and outcome">
        <div data-reveal="copy">
          <h2 className="eyebrow">My role</h2>
          <ul>{study.role.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div data-reveal="copy">
          <h2 className="eyebrow">Outcome</h2>
          {study.outcome.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section className={`page-shell ${styles.reflection}`} aria-labelledby="shikho-reflection" data-reveal="copy">
        <h2 id="shikho-reflection">The homepage is more than a collection of modules.</h2>
        <div className={styles.prose}>
          <p>The most important shift was to approach the homepage as a decision point. What matters to this student right now? What can they access? What should happen next?</p>
          <p>Designing around those questions helped connect a complex learning experience through a consistent and adaptable interface.</p>
        </div>
      </section>

      <section className="case-next page-shell" data-reveal="contact">
        <span className="eyebrow">Next project</span>
        {nextProject?.href && (
          <a className="case-next-link" href={nextProject.href}>
            {nextProject.title} <span aria-hidden="true">→</span>
          </a>
        )}
      </section>
    </main>
  );
}

import type { ReactNode } from "react";
import { ecosystem, heroVariants, paymentVariants, quarterVariants, reuseContexts, reuseMatrix, routineVariants } from "@/data/shikho-architecture";
import type { ShikhoFigure } from "@/data/shikho-case-study";
import { Visual } from "./ShikhoVisual";
import styles from "./ShikhoArchitecture.module.css";
import study from "./ShikhoCaseStudy.module.css";

function Figures({ items }: { items: readonly ShikhoFigure[] }) {
  return items.map((item) => <Visual key={item[0]} item={item} />);
}

function Feature({ title, name, children }: { title: string; name: string; children: ReactNode }) {
  return (
    <section className={styles.feature} aria-label={title}>
      <header className={styles.featureHead}>
        <p className="eyebrow">{name}</p>
        <h4>{title}</h4>
      </header>
      {children}
    </section>
  );
}

const anatomy = [
  ["Subject identity", "The subject tag anchors the card in the student’s course."],
  ["Activity type", "A nested chip and icon identify a class, exam, homework or model test."],
  ["Content", "The lesson or assessment title names the work."],
  ["Schedule or exam details", "The metadata changes with the type of activity."],
  ["Completion", "A status mark indicates completion where the variant calls for it."],
  ["Action", "The button is shown when this variant includes a next action."],
] as const;

function RoutineAnatomy() {
  return (
    <Feature title="Designed around product logic, not just appearance." name="Routine card · 10 variants">
      <p className={styles.description}>Activity type, completion and available actions determine which card a student sees. The subject tag, activity chip and supporting icons are nested instances inside the card.</p>
      <div className={styles.anatomy}>
        <div className={styles.specimen}>
          <div className={styles.annotatedCard}>
            <ol className={styles.markers} aria-hidden="true">
            {anatomy.map(([label], i) => <li key={label}>{i + 1}</li>)}
            </ol>
            <Visual item={["routine-anatomy", "Exam card with completion and an action"]} sizes="(max-width: 767px) 85vw, 540px" />
          </div>
          <Visual item={["activity-chips", "Reusable activity chips"]} sizes="(max-width: 767px) 85vw, 500px" />
        </div>
        <ol className={styles.key}>
          {anatomy.map(([label, description]) => (
            <li key={label}><strong>{label}</strong><span>{description}</span></li>
          ))}
        </ol>
      </div>
      <dl className={styles.properties} aria-label="Routine card variant properties">
        <div><dt>Card type</dt><dd>Routine · Homework · Exam · Model test</dd></div>
        <div><dt>Action button</dt><dd>False · True · Default</dd></div>
        <div><dt>Completion</dt><dd>Yes · No · False. A separate Boolean defaults to true.</dd></div>
      </dl>
      <p className={styles.note}>Selected documented combinations from the Figma set.</p>
      <div className={styles.variantGrid}><Figures items={routineVariants} /></div>
    </Feature>
  );
}

function QuarterProgress() {
  return (
    <Feature title="Progress, availability and access in one place." name="Quarter progress · 5 variants">
      <p className={styles.description}>The card combines academic progress with enrollment and availability. The nested admit tag carries enrollment status, while the action reflects what the student can do next.</p>
      <div className={styles.quarter}>
        <div className={styles.quarterStates}><Figures items={quarterVariants} /></div>
        <div className={styles.quarterUsage}>
          <Visual item={["home-progress", "Quarter progress on the paid homepage"]} />
          <div className={styles.quarterParts}>
            <Visual item={["program-status", "Program status"]} sizes="48px" />
            <Visual item={["admit-tags", "Admit tags"]} sizes="84px" />
          </div>
        </div>
      </div>
    </Feature>
  );
}

function HeroFamily() {
  return (
    <Feature title="A configurable orientation layer." name="Homepage hero · 5 variants">
      <p className={styles.description}>Course context, identity, membership and guidance are configurable within the same top area. The Paid variant nests a profile section, avatar, streak badge, Focus Hub banner and supporting navigation and icons.</p>
      <div className={styles.heroSet}><Figures items={heroVariants} /></div>
      <div className={styles.heroParts}>
        <Visual item={["hero-profile", "Profile image and avatar states"]} />
        <Visual item={["streak", "Streak badge"]} sizes="62px" />
        <Visual item={["focus-banners", "Focus Hub banner states"]} />
      </div>
    </Feature>
  );
}

function PaymentFamily() {
  return (
    <Feature title="Communicating changes in access." name="Payment and access banners · 13 variants">
      <p className={styles.description}>The banner family varies by message and placement. A countdown, expired trial and overdue installment each call for a different next step.</p>
      <div className={styles.paymentGrid}><Figures items={paymentVariants} /></div>
      <div className={styles.placement}>
        <p>The 30-day callback message has both top and bottom variants in the source set.</p>
        <Visual item={["callback-top", "30-day callback · Top"]} />
        <Visual item={["callback-bottom", "30-day callback · Bottom"]} />
      </div>
    </Feature>
  );
}

function ReuseEvidence() {
  return (
    <Feature title="Shared components. Contextual configurations." name="Component reuse">
      <p className={styles.description}>The hero, home widgets and bottom navigation trace to shared component families in all seven inspected frames. Routine, progress, payment and guidance components appear according to the condition shown.</p>
      <div className={styles.trace}>
        <div className={styles.traceSource}>
          <h5>Shared hero source</h5>
          <Visual item={["hero-paid", "Paid variant in the central Hero section set"]} />
          <p className={styles.note}>The same set supplies the hero for multiple homepage contexts.</p>
        </div>
        <div className={styles.tracePairs}>
          <div><h5>Selected variant</h5><h5>Homepage configuration</h5></div>
          <div><Visual item={["hero-free", "Free"]} /><Visual item={["free-home-header", "Free homepage"]} /></div>
          <div><Visual item={["hero-premium", "Premium Tag"]} /><Visual item={["paid-home-header", "Paid homepage"]} /></div>
          <div><Visual item={["hero-no-focus", "Without Focus Hub"]} /><Visual item={["expired-header", "Trial expired homepage"]} /></div>
        </div>
      </div>
      <h5 id="shikho-matrix-title" className={styles.matrixTitle}>Component reuse across seven inspected homepages</h5>
      <p className={styles.matrixHint}>Scroll sideways to compare all seven homepages <span aria-hidden="true">→</span></p>
      <div className={styles.matrix} tabIndex={0} role="region" aria-labelledby="shikho-matrix-title">
        <table aria-labelledby="shikho-matrix-title" aria-describedby="shikho-matrix-note">
          <thead><tr><th scope="col">Component family</th>{reuseContexts.map(context => <th scope="col" key={context}>{context}</th>)}</tr></thead>
          <tbody>
            {reuseMatrix.map(([name, ...presence]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {presence.map((present, i) => <td key={reuseContexts[i]} className={present ? styles.present : undefined}>{present ? "Yes" : "—"}{!present && <span className={styles.visuallyHidden}>Not identified</span>}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p id="shikho-matrix-note" className={styles.note}>A dash means the family wasn’t identified in that representative frame. Other configurations of the same context may use it.</p>
    </Feature>
  );
}

export function ShikhoArchitecture() {
  return (
    <div className={`page-shell ${styles.architecture}`}>
      <header className={`${study.chapter} ${styles.chapterHead}`}>
        <p className="eyebrow">Chapter 03 · Design system &amp; component architecture</p>
        <h2 id="architecture-chapter">One system behind every experience</h2>
      </header>
      <header className={styles.foundationLead} data-reveal="copy">
        <h3>One foundation. Multiple experiences.</h3>
        <p>I established a centralized component architecture for the homepage. Configurable variants let the same visual and functional patterns support different activities, progress states, access conditions and actions across complete student experiences.</p>
      </header>
      <div className={styles.foundation} data-reveal="frame">
        <section>
          <h4>Foundations</h4>
          <Figures items={[["subject-icons", "Subject icons"], ["activity-chips", "Activity chips"], ["progress-bar", "Progress indicators"]]} />
        </section>
        <section>
          <h4>Learning components</h4>
          <Figures items={[["day-cards", "Day cards"], ["routine-with-action", "Routine card"], ["quarter-running-card", "Quarter progress"]]} />
        </section>
        <section>
          <h4>Contextual modules</h4>
          <Figures items={[["hero-paid", "Homepage hero"], ["trial-clock", "Payment banner"], ["discovery-cards", "Discovery cards"]]} />
        </section>
        <section>
          <h4>Supporting tools and navigation</h4>
          <div className={styles.tools}>
            <Visual item={["widgets", "Learning widgets"]} />
            <Visual item={["nav-components", "Home navigation states"]} sizes="80px" />
          </div>
        </section>
      </div>
      <RoutineAnatomy />
      <QuarterProgress />
      <HeroFamily />
      <PaymentFamily />
      <Feature title="The components beyond the homepage." name="Supporting ecosystem">
        <div className={styles.ecosystem}>
          {ecosystem.map(({ title, items }) => (
            <section key={title}><h5>{title}</h5><div><Figures items={items} /></div></section>
          ))}
        </div>
      </Feature>
      <ReuseEvidence />
    </div>
  );
}

import type { CSSProperties, ReactNode } from "react";
import { ecosystem, heroVariants, paymentVariants, quarterVariants, reuseContexts, reuseMatrix, routineVariants } from "@/data/shikho-architecture";
import { shikhoDesignScope, type ShikhoFigure } from "@/data/shikho-case-study";
import { Visual } from "./ShikhoVisual";
import styles from "./ShikhoArchitecture.module.css";
import study from "./ShikhoCaseStudy.module.css";

function Figures({ items }: { items: readonly ShikhoFigure[] }) {
  return items.map((item) => <Visual key={item[0]} item={item} />);
}

function Family({ title, count, children, wide = false }: {
  title: string;
  count: number;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <article className={wide ? styles.wide : undefined}>
      <header className={styles.familyHead}>
        <h4>{title}</h4><span>{count} variants</span>
      </header>
      {children}
    </article>
  );
}

const routinePieces = [
  { label: "Subject tag", crop: [13, 33, 18, 97], width: 97 },
  { label: "Activity chip", crop: [13, 33, 113, 107], width: 107 },
  { label: "Supporting icon", crop: [84, 27, 108, 27], width: 27 },
  { label: "Completion indicator", crop: [15, 29, 299, 29], width: 29 },
  { label: "Optional action", crop: [116, 48, 20, 306], width: 221 },
] as const;

function RoutineAnatomy() {
  return (
    <Family title="Routine card" count={10} wide>
      <p>Activity type, completion and available actions determine the card a student sees. Subject tags, activity chips and supporting icons are nested inside the card.</p>
      <div className={styles.construction}>
        <ul className={styles.pieces} aria-label="Nested routine card elements">
          {routinePieces.map(({ label, crop, width }) => (
            <li key={label} style={{ "--piece-width": `${width}px` } as CSSProperties}>
              <Visual item={["routine-anatomy", label]} crop={crop} sizes="400px" />
            </li>
          ))}
        </ul>
        <span className={styles.constructionArrow} aria-hidden="true">→</span>
        <div className={styles.specimen}>
          <Visual item={["routine-anatomy", "Assembled routine card", "An exam with completion and a next action. Its title and timing come from the activity."]} sizes="(max-width: 700px) 83vw, 530px" />
        </div>
      </div>
      <dl className={styles.properties} aria-label="Routine card variant properties">
        <div><dt>Card Type</dt><dd>Routine · Homework · Exam · Model test</dd></div>
        <div><dt>CTA</dt><dd>False · True · Default</dd></div>
        <div><dt>Completed</dt><dd>Yes · No · False. A separate Boolean defaults to true.</dd></div>
      </dl>
      <details className={study.details}>
        <summary>Inspect five documented routine card combinations</summary>
        <div className={study.three}><Figures items={routineVariants} /></div>
      </details>
    </Family>
  );
}

function ReuseEvidence() {
  return (
    <div className={study.subsection}>
      <header className={study.sectionHead}>
        <h3>How components are reused</h3>
        <p>The hero, home widgets and bottom navigation trace to shared Figma component families in all seven inspected frames. Routine, progress, payment and guidance modules appear according to the student’s context.</p>
      </header>
      <ol className={`${study.sequence} ${styles.trace}`}>
        <li className={styles.sourceSet}>
          <h4>Shared Hero component set</h4>
          <p>Paid and Free are two of the five variants in the same Figma component set.</p>
          <div className={styles.sourceSamples}><Figures items={heroVariants.slice(0, 2)} /></div>
        </li>
        <li><Visual item={["hero-free", "Selected variant", "The Free variant configures the same hero for discovery."]} /></li>
        <li><Visual item={["free", "Homepage experience", "The Free homepage places the shared hero above the discovery content."]} /></li>
      </ol>
      <details className={study.details}>
        <summary id="shikho-matrix-title">Inspect component reuse across seven homepages</summary>
        <p className={styles.matrixHint}>Scroll sideways to compare all seven contexts.</p>
        <div className={styles.matrix} tabIndex={0} role="region" aria-labelledby="shikho-matrix-title">
          <table aria-labelledby="shikho-matrix-title" aria-describedby="shikho-matrix-note">
            <thead><tr><th scope="col">Component family</th>{reuseContexts.map(context => <th scope="col" key={context}>{context}</th>)}</tr></thead>
            <tbody>
              {reuseMatrix.map(([name, ...presence]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {presence.map((present, index) => <td key={reuseContexts[index]}>{present ? "Yes" : <><span aria-hidden="true">—</span><span className={study.srOnly}>Not identified</span></>}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p id="shikho-matrix-note" className={styles.note}>A dash means the family wasn’t identified in that representative frame. Other configurations of the same context may use it.</p>
      </details>
    </div>
  );
}

export function ShikhoArchitecture() {
  return (
    <section id="system" className={study.section} aria-labelledby="system-title">
      <header className={styles.systemHead}>
        <h2 id="system-title">Centralized component architecture</h2>
        <p>Configurable variants support different activities, progress states, access conditions and actions across complete student experiences.</p>
        <a href="#design-scope">{shikhoDesignScope.map(([label, count]) => `${count} ${label.toLowerCase()}`).join(" · ")}</a>
      </header>
      <div className={styles.foundation} aria-label="Centralized foundation">
        <article className={styles.foundationElements}>
          <h3>Foundational elements</h3>
          <Figures items={[["subject-icons", "Subject icons"], ["activity-chips", "Activity chips"], ["progress-bar", "Progress indicators"]]} />
        </article>
        <article className={styles.foundationLearning}>
          <h3>Learning components</h3>
          <div className={styles.boardPair}>
            <div><Figures items={[["day-cards", "Day selection"], ["routine-with-action", "Routine card with a next action"]]} /></div>
            <Visual item={["chapter-cards", "Chapter activity cards"]} />
          </div>
        </article>
        <article className={styles.foundationContext}>
          <h3>Contextual modules</h3>
          <div className={styles.boardPair}><Figures items={[["focus-banners", "Focus Hub banners"], ["discovery-set", "Discovery modules"]]} /></div>
        </article>
        <article className={styles.foundationTools}>
          <h3>Supporting tools and navigation</h3>
          <div className={styles.boardPair}><Figures items={[["widgets", "Learning widgets"], ["nav-components", "Home navigation states"]]} /></div>
        </article>
      </div>

      <div className={study.subsection}>
        <header className={study.sectionHead}>
          <h3>Components designed around product logic</h3>
        </header>
        <div className={styles.families}>
          <RoutineAnatomy />
          <Family title="Quarter progress" count={5}>
            <p>The card combines progress with enrollment and availability. The admit tag carries enrollment status and the action reflects what students can do next.</p>
            <div className={`${styles.comparison} ${styles.quarterCompare}`}>
              <Visual item={quarterVariants[1]} />
              <Visual item={quarterVariants[2]} />
              <Visual item={quarterVariants[4]} />
            </div>
            <details className={study.details}>
              <summary>Completed and upcoming states</summary>
              <div className={styles.comparison}><Figures items={[quarterVariants[0], quarterVariants[3], ["admit-tags", "Admit tags"]]} /></div>
            </details>
          </Family>
          <Family title="Payment and access banners" count={13}>
            <p>Message and placement change with access. A countdown, expired trial and overdue installment each call for a different next step.</p>
            <div className={`${styles.comparison} ${styles.bannerCompare}`}><Figures items={paymentVariants.slice(0, 3)} /></div>
            <details className={study.details}>
              <summary>Extensions and callback placement</summary>
              <div className={styles.comparison}>
                <Figures items={[...paymentVariants.slice(3), ["callback-top", "30-day callback · Top"], ["callback-bottom", "30-day callback · Bottom"]]} />
              </div>
            </details>
          </Family>
          <Family title="Homepage hero" count={5} wide>
            <p>The same top area configures course context, identity, membership and guidance. Paid nests a profile section, streak badge and Focus Hub alongside the navigation.</p>
            <div className={styles.heroVariants}>
              <Visual item={["hero-no-focus", "Without Focus Hub", "The orientation layer gives the space back to learning."]} />
              <Visual item={["hero-premium", "Premium Tag", "The membership indicator sits alongside the course context."]} />
              <Visual item={["hero-search", "With Search", "The header adds a search field."]} />
            </div>
            <details className={study.details}>
              <summary>Paid and Free variants and nested elements</summary>
              <div className={styles.heroVariants}><Figures items={[...heroVariants.slice(0, 2), ["streak", "Streak badge"], ["hero-profile", "Profile and avatar states"]]} /></div>
            </details>
          </Family>
        </div>
        <details className={study.details}>
          <summary>Explore supporting activity, subject and progress components</summary>
          <div className={styles.ecosystem}>
            <Figures items={[
              ecosystem[0].items[1],
              ecosystem[1].items[0],
              ecosystem[1].items[1],
              ecosystem[1].items[2],
            ]} />
          </div>
        </details>
      </div>

      <ReuseEvidence />
    </section>
  );
}

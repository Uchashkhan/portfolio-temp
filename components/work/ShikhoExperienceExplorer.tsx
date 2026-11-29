"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { homepageContexts, type ShikhoFigure } from "@/data/shikho-case-study";
import { Visual } from "./ShikhoVisual";
import styles from "./ShikhoCaseStudy.module.css";

const [free, paid, trial, expired, installment, complimentary, unenrolled] = homepageContexts;

const contexts = [
  { item: free, tab: "Free", changes: "A free-learning entry point takes the place of the daily schedule and progress tools.", shared: "Hero, learning widgets and bottom navigation." },
  { item: trial, tab: "Trial", changes: "A countdown shows the remaining trial time and provides an enrollment action.", shared: "Routine, priority subjects, quarter progress and Focus Hub." },
  { item: paid, tab: "Paid", changes: "Today’s schedule and priority subjects take precedence. Quarter progress and learning tools stay within reach.", shared: "Hero, Focus Hub, day cards, routine and quarter progress." },
  { item: expired, tab: "Trial Expired", changes: "The trial-ended banner offers enrollment while quarter status remains visible.", shared: "Hero, routine, priority subjects, progress and the payment banner family." },
  { item: installment, tab: "Installment Expired", changes: "An overdue installment calls for payment. Quarter cards preserve the student’s learning context.", shared: "Hero, routine, priority subjects, progress and the payment banner family." },
  { item: complimentary, tab: "Complimentary Course", changes: "Course guidance appears above the routine area and quarter cards communicate availability.", shared: "Hero, quarter progress, learning widgets and bottom navigation." },
  { item: unenrolled, tab: "Not Enrolled", changes: "Available progress remains visible and quarter cards explain where enrollment is required.", shared: "Hero, quarter progress, learning widgets and bottom navigation." },
] as const;

const accessBanners: Partial<Record<(typeof contexts)[number]["tab"], ShikhoFigure>> = {
  "Trial Expired": ["trial-ended", "Trial-ended banner"],
  "Installment Expired": ["installment-ended", "Overdue installment banner"],
};

export function ShikhoExperienceExplorer() {
  const [active, setActive] = useState(2);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    const last = contexts.length - 1;
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className={styles.explorer}>
      <div className={styles.tabs} role="tablist" aria-label="Student contexts">
        {contexts.map(({ tab }, index) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`shikho-context-tab-${index}`}
            aria-controls={`shikho-context-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            ref={(element) => { tabs.current[index] = element; }}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleKeys(event, index)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className={styles.contextPanels}>
        {contexts.map(({ item, tab, changes, shared }, index) => {
          const selected = active === index;
          const banner = accessBanners[tab];
          return (
            <div
              key={tab}
              id={`shikho-context-panel-${index}`}
              role="tabpanel"
              aria-labelledby={`shikho-context-tab-${index}`}
              className={styles.contextPanel}
              data-active={selected}
              aria-hidden={!selected}
              inert={!selected}
              tabIndex={selected ? 0 : -1}
            >
              <div className={styles.contextVisual}>
                {selected && banner && <Visual item={banner} caption={false} />}
                {selected && (
                  <Visual
                    item={item}
                    caption={false}
                    crop={item[0] === "paid" || item[0] === "trial" || item[0] === "complimentary" || item[0] === "unenrolled" ? [0, 588] : undefined}
                    sizes="(max-width: 700px) 70vw, 375px"
                  />
                )}
              </div>
              <div className={styles.contextCopy}>
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
                <dl>
                  <div><dt>What changes</dt><dd>{changes}</dd></div>
                  <div><dt>Shared components</dt><dd>{shared}</dd></div>
                </dl>
                <a className={styles.detailLink} href={`/projects/shikho-case/study/${item[0]}.webp`} target="_blank" rel="noopener noreferrer">
                  Open original export <span aria-hidden="true">↗</span><span className={styles.srOnly}> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useId, useRef, useState } from "react";
import styles from "./ReportCardTrend.module.css";

const metrics = ["Class completion", "Chapter exam score"] as const;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;
const comparisonQuarters = ["Quarter 1", "Quarter 3", "Quarter 4"] as const;
type Comparison = (typeof comparisonQuarters)[number];

const series = {
  "Quarter 1": [[32, 41, 45, 42, 48, 54, 59, 57, 64, 69, 73, 75], [44, 49, 52, 51, 58, 62, 63, 61, 66, 72, 75, 76]],
  "Quarter 2": [[41, 48, 53, 52, 59, 64, 68, 66, 73, 80, 84, 90], [49, 52, 50, 55, 60, 59, 64, 69, 66, 73, 77, 81]],
  "Quarter 3": [[50, 56, 59, 64, 63, 68, 73, 77, 73, 78, 82, 86], [54, 59, 62, 58, 65, 70, 68, 72, 77, 75, 83, 87]],
  "Quarter 4": [[38, 44, 49, 47, 55, 61, 65, 68, 72, 77, 82, 85], [39, 45, 48, 51, 57, 58, 63, 65, 70, 72, 74, 79]],
  "Year to date": [[40, 45, 50, 56, 63, 67, 71, 70, 74, 79, 85, 89], [46, 48, 51, 54, 58, 63, 62, 68, 72, 75, 78, 83]],
} as const;

const axis = [100, 75, 50, 25, 0];
const windowSize = 5;

function xAt(index: number) {
  return 8 + index * 84 / (windowSize - 1);
}

function trendPath(values: readonly number[]) {
  let path = `M ${xAt(0)} ${100 - values[0]}`;
  for (let index = 1; index < values.length; index++) {
    const middle = (xAt(index - 1) + xAt(index)) / 2;
    path += ` C ${middle} ${100 - values[index - 1]}, ${middle} ${100 - values[index]}, ${xAt(index)} ${100 - values[index]}`;
  }
  return path;
}

export function ReportCardTrend() {
  const id = useId();
  const compareSelect = useRef<HTMLSelectElement>(null);
  const [metric, setMetric] = useState<0 | 1>(0);
  const [year, setYear] = useState(false);
  const [comparison, setComparison] = useState<Comparison | "">("");
  const [start, setStart] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const period = year ? "Year to date" : "Quarter 2";
  const data = series[period][metric];
  const other = !year && comparison ? series[comparison][metric] : undefined;
  const end = Math.min(data.length - windowSize, start);
  const visible = data.slice(end, end + windowSize);
  const path = trendPath(visible);
  const label = (point: number) => year ? months[point] : `Week ${point + 1}`;
  const difference = selected !== null && other ? data[selected] - other[selected] : null;

  function changePeriod(showYear: boolean) {
    setYear(showYear);
    setStart(0);
    setSelected(null);
  }

  function moveTimeline(offset: number) {
    setStart(Math.max(0, Math.min(data.length - windowSize, end + offset)));
    setSelected(null);
  }

  return (
    <div className={styles.demo} role="group" aria-label="Performance trends portfolio demo">
      <div className={styles.demoHead}>
        <div>
          <p className={styles.demoLabel}>Portfolio demo · Illustrative data</p>
          <h4>Performance trends</h4>
        </div>
        <fieldset className={styles.switch}>
          <legend className={styles.srOnly}>Academic period</legend>
          <label><input type="radio" name={`${id}-period`} checked={!year} onChange={() => changePeriod(false)} /><span>Quarter</span></label>
          <label><input type="radio" name={`${id}-period`} checked={year} onChange={() => changePeriod(true)} /><span>Year to date</span></label>
        </fieldset>
      </div>

      <div className={styles.controls}>
        <fieldset className={styles.switch}>
          <legend>Metric</legend>
          {metrics.map((name, index) => (
            <label key={name}>
              <input type="radio" name={`${id}-metric`} checked={metric === index} onChange={() => setMetric(index === 0 ? 0 : 1)} />
              <span>{name}</span>
            </label>
          ))}
        </fieldset>
        {!year && (
          <div className={styles.comparison}>
            <label htmlFor={`${id}-compare`}>Compare with</label>
            <div>
              <select id={`${id}-compare`} ref={compareSelect} value={comparison} onChange={event => setComparison(event.target.value as Comparison | "")}>
                <option value="">None</option>
                {comparisonQuarters.map(quarter => <option key={quarter}>{quarter}</option>)}
              </select>
              {comparison && (
                <button type="button" onClick={() => {
                  setComparison("");
                  compareSelect.current?.focus();
                }}>Remove comparison</button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className={styles.legend}>
        <span><i aria-hidden="true" />{period}</span>
        {other && <span><i className={styles.dashed} aria-hidden="true" />{comparison}</span>}
      </div>
      <div className={styles.chart}>
        <div className={styles.axis} aria-hidden="true">{axis.map(value => <span key={value}>{value}%</span>)}</div>
        <div className={styles.plot}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id={`${id}-fill`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#457edc" stopOpacity=".27" />
                <stop offset="100%" stopColor="#457edc" stopOpacity=".04" />
              </linearGradient>
            </defs>
            {axis.map(value => <line key={value} x1="0" x2="100" y1={100 - value} y2={100 - value} vectorEffect="non-scaling-stroke" className={styles.gridline} />)}
            <path d={`${path} L ${xAt(windowSize - 1)} 100 H ${xAt(0)} Z`} fill={`url(#${id}-fill)`} />
            <path d={path} vectorEffect="non-scaling-stroke" className={styles.currentLine} />
            {other && <path d={trendPath(other.slice(end, end + windowSize))} vectorEffect="non-scaling-stroke" className={styles.comparisonLine} />}
          </svg>
          {visible.map((value, index) => {
            const point = end + index;
            const active = selected === point;
            return (
              <button
                type="button"
                className={styles.point}
                style={{ left: `${xAt(index)}%`, top: `${100 - value}%` }}
                aria-label={`${label(point)}, ${period} ${value}%${other ? `, ${comparison} ${other[point]}%` : ""}`}
                aria-pressed={active}
                key={point}
                onClick={() => setSelected(active ? null : point)}
              ><span aria-hidden="true" /></button>
            );
          })}
          {selected !== null && selected >= end && selected < end + windowSize && (
            <div className={styles.tooltip} style={{ left: `clamp(4.8rem, ${xAt(selected - end)}%, 100% - 4.8rem)` }} aria-hidden="true">
              <strong>{label(selected)}</strong>
              <span>{period} · {data[selected]}%</span>
              {other && <span>{comparison} · {other[selected]}%</span>}
              {difference !== null && <span>{difference > 0 ? "+" : ""}{difference} percentage points</span>}
            </div>
          )}
        </div>
        <div className={styles.xLabels} aria-hidden="true">
          {visible.map((_, index) => <span style={{ left: `${xAt(index)}%` }} key={index}>{year ? label(end + index) : `W${end + index + 1}`}</span>)}
        </div>
      </div>

      <div className={styles.timeline}>
        <button type="button" onClick={() => moveTimeline(-(windowSize - 1))} disabled={end === 0} aria-label={year ? "Previous months" : "Previous weeks"}>← Earlier</button>
        <span>{label(end)} – {label(end + windowSize - 1)}</span>
        <button type="button" onClick={() => moveTimeline(windowSize - 1)} disabled={end + windowSize >= data.length} aria-label={year ? "Next months" : "Next weeks"}>Later →</button>
      </div>
      <p className={styles.readout} role="status">
        {selected === null ? "Select a point to inspect its value." : (
          <><strong>{label(selected)}</strong> · {metrics[metric]} · {period} {data[selected]}%{other && ` · ${comparison} ${other[selected]}%`}{difference !== null && ` · ${difference > 0 ? "+" : ""}${difference} percentage points`}</>
        )}
      </p>
    </div>
  );
}

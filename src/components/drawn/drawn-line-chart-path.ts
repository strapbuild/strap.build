/** Chart box in SVG user units; the SVG stretches it to its CSS box. */
export const chartWidth = 100;
export const chartHeight = 100;

type Point = { x: number; y: number };

const toPoints = (values: readonly number[]): Point[] =>
  values.map((value, index) => ({
    x: values.length > 1 ? (index / (values.length - 1)) * chartWidth : 0,
    y: (1 - Math.min(Math.max(value, 0), 1)) * chartHeight,
  }));

const round = (value: number): number => Math.round(value * 100) / 100;

const curveSegment = (before: Point, from: Point, to: Point, after: Point): string => {
  const control1 = { x: from.x + (to.x - before.x) / 6, y: from.y + (to.y - before.y) / 6 };
  const control2 = { x: to.x - (after.x - from.x) / 6, y: to.y - (after.y - from.y) / 6 };
  return `C${round(control1.x)} ${round(control1.y)} ${round(control2.x)} ${round(control2.y)} ${round(to.x)} ${round(to.y)}`;
};

/** A smooth line through values from 0 (bottom) to 1 (top), spread evenly across the chart width. */
export const lineChartPath = (values: readonly number[]): string => {
  const points = toPoints(values);
  const first = points[0];
  if (!first) return '';
  const segments = points.slice(1).map((to, index) => {
    const from = points[index] ?? first;
    const before = points[index - 1] ?? from;
    const after = points[index + 2] ?? to;
    return curveSegment(before, from, to, after);
  });
  return [`M${round(first.x)} ${round(first.y)}`, ...segments].join(' ');
};

/** The line closed down to the bottom edge, for the area under it. */
export const lineChartAreaPath = (values: readonly number[]): string => {
  const line = lineChartPath(values);
  return line ? `${line} V${chartHeight} H0 Z` : '';
};

/** Evenly spaced horizontal rule positions, excluding the top and bottom edges. */
export const gridLinePath = (count: number): string =>
  Array.from({ length: count }, (_, index) => `M0 ${round(((index + 1) / (count + 1)) * chartHeight)} H${chartWidth}`).join(' ');

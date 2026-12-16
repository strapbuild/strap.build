import { chartHeight, chartWidth, gridLinePath, lineChartAreaPath, lineChartPath } from './drawn-line-chart-path';

/** `brand`: the main line; `brand-300`: a baseline or comparison line. */
export type DrawnLineChartTone = 'brand' | 'brand-300';

export type DrawnLineChartSeries = {
  /** Values from 0 (bottom) to 1 (top), spread evenly across the width. */
  values: readonly number[];
  tone: DrawnLineChartTone;
  dashed?: boolean;
  /** Fill the area under the line with `brand-50`. */
  area?: boolean;
};

export type DrawnLineChartProps = {
  series: readonly DrawnLineChartSeries[];
  /** Number of faint horizontal rules; default 3. */
  gridLines?: number;
  /** Labels under the chart, spread across its width as HTML text. */
  labels?: readonly string[];
  /** Height (and width) classes for the chart box, for example `h-32`. */
  chartClassName: string;
  /** Placement classes for the chart and its labels. */
  className?: string;
};

const toneClasses: Record<DrawnLineChartTone, string> = {
  brand: 'stroke-brand',
  'brand-300': 'stroke-brand-300',
};

/** A line chart drawn as SVG paths that stretch to the box while every stroke keeps its width; no text inside the SVG. */
export function DrawnLineChart({ series, gridLines = 3, labels, chartClassName, className }: DrawnLineChartProps) {
  return (
    <div className={className}>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        preserveAspectRatio="none"
        className={`block w-full overflow-visible ${chartClassName}`}
      >
        {gridLines > 0 ? (
          <path d={gridLinePath(gridLines)} className="fill-none stroke-rule-soft stroke-1" vectorEffect="non-scaling-stroke" />
        ) : null}
        {series.map((line, index) =>
          line.area ? <path key={`area-${index}`} d={lineChartAreaPath(line.values)} className="fill-brand-50 stroke-none" /> : null,
        )}
        {series.map((line, index) => (
          <path
            key={`line-${index}`}
            d={lineChartPath(line.values)}
            className={`fill-none stroke-2 ${toneClasses[line.tone]}`}
            strokeDasharray={line.dashed ? '5 5' : undefined}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {labels ? (
        <div className="mt-2 flex justify-between text-drawn-xs text-muted">
          {labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

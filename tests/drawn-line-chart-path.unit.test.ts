import { describe, expect, it } from 'vitest';
import { chartHeight, chartWidth, gridLinePath, lineChartAreaPath, lineChartPath } from '../src/components/drawn/drawn-line-chart-path';

describe('lineChartPath', () => {
  it('returns an empty path for no values', () => {
    expect(lineChartPath([])).toBe('');
  });

  it('draws only a move to the left edge for a single value', () => {
    expect(lineChartPath([0.5])).toBe('M0 50');
  });

  it('places 0 at the bottom and 1 at the top, spread across the full width', () => {
    expect(lineChartPath([0, 1])).toBe('M0 100 C16.67 83.33 83.33 16.67 100 0');
  });

  it('spreads a normal series evenly and ends on the right edge', () => {
    const path = lineChartPath([0, 0.5, 1]);
    expect(path).toBe('M0 100 C8.33 91.67 33.33 66.67 50 50 C66.67 33.33 91.67 8.33 100 0');
    expect(path.startsWith(`M0 ${chartHeight}`)).toBe(true);
    expect(path.endsWith(`${chartWidth} 0`)).toBe(true);
  });

  it('keeps a flat line flat when all values are equal', () => {
    expect(lineChartPath([0.5, 0.5, 0.5])).toBe('M0 50 C8.33 50 33.33 50 50 50 C66.67 50 91.67 50 100 50');
  });

  it('clamps values outside 0 to 1 onto the chart box', () => {
    expect(lineChartPath([2, -1])).toBe('M0 0 C16.67 16.67 83.33 83.33 100 100');
    expect(lineChartPath([2, -1])).toBe(lineChartPath([1, 0]));
  });

  it('draws one curve segment per value after the first', () => {
    const segments = lineChartPath([0.1, 0.4, 0.2, 0.9, 0.6]).split('C');
    expect(segments).toHaveLength(5);
  });
});

describe('lineChartAreaPath', () => {
  it('returns an empty path for no values', () => {
    expect(lineChartAreaPath([])).toBe('');
  });

  it('closes the line down to the bottom edge', () => {
    expect(lineChartAreaPath([0, 1])).toBe(`${lineChartPath([0, 1])} V${chartHeight} H0 Z`);
  });

  it('closes a single value the same way', () => {
    expect(lineChartAreaPath([0.5])).toBe('M0 50 V100 H0 Z');
  });
});

describe('gridLinePath', () => {
  it('returns an empty path for no lines', () => {
    expect(gridLinePath(0)).toBe('');
  });

  it('puts a single rule in the middle', () => {
    expect(gridLinePath(1)).toBe('M0 50 H100');
  });

  it('spaces rules evenly and leaves out the top and bottom edges', () => {
    expect(gridLinePath(3)).toBe('M0 25 H100 M0 50 H100 M0 75 H100');
  });
});

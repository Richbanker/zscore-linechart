import React from 'react';
import { render } from '@testing-library/react';
import { Line } from 'recharts';
import ZScoreChart from './ZScoreChart';

jest.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: React.ReactNode }) => children,
  LineChart: ({ children }: { children: React.ReactNode }) => children,
  Line: jest.fn(() => null),
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  Legend: () => null,
}));

type Point = { name: string; pv_z: number; uv_z: number };
type Segment = { dataKey: 'pv' | 'uv'; stroke: string; data: Point[] };

const lineMock = Line as unknown as jest.Mock;

function segments(): Segment[] {
  return lineMock.mock.calls.map(([props]) => props as Segment);
}

describe('ZScoreChart segments', () => {
  beforeEach(() => lineMock.mockClear());

  it('covers every adjacent point pair exactly once in both series', () => {
    render(<ZScoreChart />);
    const expected = ['Page A', 'Page B', 'Page C', 'Page D', 'Page E', 'Page F', 'Page G'];
    const expectedEdges = expected.slice(1).map((name, i) => [expected[i], name]);
    for (const key of ['pv', 'uv'] as const) {
      const edges = segments().filter(segment => segment.dataKey === key)
        .flatMap(segment => segment.data.slice(1).map((point, i) => [segment.data[i].name, point.name]));
      expect(edges).toEqual(expectedEdges);
    }
  });

  it('uses the abnormal stroke only when both endpoint z-scores exceed one', () => {
    render(<ZScoreChart />);
    const normal = { pv: '#8884d8', uv: '#82ca9d' };
    const lines = segments();
    expect(lines.length).toBeGreaterThan(0);
    for (const { dataKey, stroke, data } of lines) {
      const zKey = dataKey === 'pv' ? 'pv_z' : 'uv_z';
      expect(data.length).toBeGreaterThanOrEqual(2);
      for (let i = 1; i < data.length; i++) {
        expect(Number.isFinite(data[i - 1][zKey])).toBe(true);
        expect(Number.isFinite(data[i][zKey])).toBe(true);
        const abnormal = Math.abs(data[i - 1][zKey]) > 1 && Math.abs(data[i][zKey]) > 1;
        expect(stroke).toBe(abnormal ? 'red' : normal[dataKey]);
      }
    }
  });
});

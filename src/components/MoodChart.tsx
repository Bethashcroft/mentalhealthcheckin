import { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import type { MoodEntry } from "../types";
import moodOptions from "../data/moods";

interface MoodChartProps {
  entries: MoodEntry[];
}

interface ChartDataPoint {
  date: string;
  sortDate: string;
  mood: number;
  label: string;
  emoji: string;
  count: number;
}

type DateRange = 7 | 14 | 30;

function getDateDaysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split("T")[0];
}

function buildChartData(
  entries: MoodEntry[],
  range: DateRange,
): ChartDataPoint[] {
  const cutoff = getDateDaysAgo(range);

  const filtered = entries.filter((entry) => entry.date >= cutoff);

  const grouped = new Map<string, number[]>();

  for (const entry of filtered) {
    const existing = grouped.get(entry.date) ?? [];
    existing.push(entry.mood);
    grouped.set(entry.date, existing);
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, moods]) => {
      const average = Math.round(
        moods.reduce((sum, m) => sum + m, 0) / moods.length,
      );
      const option = moodOptions.find((o) => o.level === average);
      return {
        date: new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
        }),
        sortDate: date,
        mood: average,
        count: moods.length,
        label: option?.label ?? "",
        emoji: option?.emoji ?? "",
      };
    });
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload as ChartDataPoint;
    return (
      <div className="chart-tooltip">
        <p>
          {data.emoji} {data.label}
        </p>
        <p className="tooltip-date">{data.date}</p>
        {data.count > 1 && (
          <p className="tooltip-count">Average of {data.count} check-ins</p>
        )}
      </div>
    );
  }
  return null;
};

function MoodChart({ entries }: MoodChartProps) {
  const [range, setRange] = useState<DateRange>(14);

  if (entries.length < 2) {
    return (
      <div className="mood-chart">
        <h2>Mood Trends</h2>
        <p className="empty-message">
          The average mood of check-ins per day will be plotted on a graph. Come
          back each day to see your mood trend develop!
        </p>
      </div>
    );
  }

  const chartData = buildChartData(entries, range);
  return (
    <div className="mood-chart">
      <div className="chart-header">
        <h2>Mood Trends</h2>
        <div className="range-buttons">
          {([7, 14, 30] as DateRange[]).map((days) => (
            <button
              key={days}
              className={`range-button ${range === days ? "active" : ""}`}
              onClick={() => setRange(days)}
            >
              {days}d
            </button>
          ))}
        </div>
      </div>
      <p className="chart-description">
        Daily average mood
        {chartData.length > 0 ? ` over the last ${range} days` : ""}. Multiple
        check-ins on the same day are averaged.
      </p>
      <div className="chart-container">
        {chartData.length < 2 ? (
          <p className="empty-message">
            Keep checking in to see how your mood changes over {range} days!
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={chartData}
              margin={{ top: 10, right: 10, bottom: 5, left: -20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: "#718096" }}
                tickLine={false}
              />
              <YAxis
                domain={[1, 5]}
                ticks={[1, 2, 3, 4, 5]}
                tick={{ fontSize: 12, fill: "#718096" }}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="mood"
                stroke="#4299e1"
                strokeWidth={2.5}
                dot={{ fill: "#4299e1", r: 5 }}
                activeDot={{ r: 7, fill: "#3182ce" }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export default MoodChart;

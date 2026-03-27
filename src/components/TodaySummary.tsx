import type { MoodEntry } from "../types";
import moodOptions from "../data/moods";

interface TodaySummaryProps {
  entries: MoodEntry[];
}

function TodaySummary({ entries }: TodaySummaryProps) {
  const today = new Date().toISOString().split("T")[0];
  const todayEntries = entries.filter((entry) => entry.date === today);

  if (todayEntries.length === 0) {
    return null;
  }

  const averageMood = Math.round(
    todayEntries.reduce((sum, entry) => sum + entry.mood, 0),
  );
  const averageOption = moodOptions.find((o) => o.level === averageMood);

  return (
    <div className="today-summary">
      <h2>Today</h2>
      <div className="today-overview">
        <div className="today-average">
          <span className="today-emoji">{averageOption?.emoji}</span>
          <div>
            <span className="today-average-label">
              {todayEntries.length === 1 ? "Your mood" : "Average mood"}
            </span>
            <span className="today-average-value">{averageOption?.label}</span>
          </div>
        </div>
        <span className="today-count">
          {todayEntries.length} check-in{todayEntries.length !== 1 ? "s" : ""}
        </span>
      </div>
      {todayEntries.length > 1 && (
        <div className="today-entries">
          {todayEntries.map((entry) => {
            const option = moodOptions.find((o) => o.level === entry.mood);
            const time = new Date(entry.timestamp).toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            });
            return (
              <div key={entry.id} className="today-entry">
                <span>{option?.emoji}</span>
                <span className="today-entry-time">{time}</span>
                {entry.note && (
                  <span className="today-entry-note">{entry.note}</span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TodaySummary;

import { useState } from "react";
import type { MoodEntry } from "../types";
import moodOptions from "../data/moods";

interface MoodHistoryProps {
  entries: MoodEntry[];
  onDelete: (id: string) => void;
  onClear: () => void;
}

const ENTRIES_PER_PAGE = 10;

function MoodHistory({ entries, onDelete, onClear }: MoodHistoryProps) {
  const [showAll, setShowAll] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  if (entries.length === 0) {
    return (
      <div className="mood-history">
        <h2>Your History</h2>
        <p className="empty-message">
          No check-ins yet. How are you feeling today?
        </p>
      </div>
    );
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-GB", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const getMoodOption = (mood: number) => {
    return moodOptions.find((option) => option.level === mood);
  };

  const handleExport = () => {
    const lines = entries.map((entry) => {
      const option = getMoodOption(entry.mood);
      const date = new Date(entry.date + "T00:00:00").toLocaleDateString(
        "en-GB",
        {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        },
      );
      let line = `${date} — ${option?.emoji} ${option?.label}`;
      if (entry.note) {
        line += `\n  "${entry.note}"`;
      }
      return line;
    });
    const text = `Mental Health Check-In History\nExported ${new Date().toLocaleDateString("en-GB")}\n\n${lines.join("\n\n")}`;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mood-check-ins-${new Date().toISOString().split("T")[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    onClear();
    setConfirmClear(false);
    setShowAll(false);
  };

  const visibleEntries = showAll ? entries : entries.slice(0, ENTRIES_PER_PAGE);
  const hasMore = entries.length > ENTRIES_PER_PAGE;

  return (
    <div className="mood-history">
      <div className="history-header">
        <h2>Your History</h2>
        <span className="history-count">{entries.length} total</span>
      </div>
      <ul className="history-list">
        {visibleEntries.map((entry) => {
          const moodOption = getMoodOption(entry.mood);
          return (
            <li key={entry.id} className="history-entry">
              <div className="entry-mood">
                <span className="entry-emoji">{moodOption?.emoji}</span>
                <span className="entry-mood-label">{moodOption?.label}</span>
              </div>
              <div className="entry-details">
                <span className="entry-date">{formatDate(entry.date)}</span>
                {entry.note && <p className="entry-note">{entry.note}</p>}
              </div>
              <button
                className="delete-button"
                onClick={() => onDelete(entry.id)}
                aria-label="Delete entry"
              >
                ×
              </button>
            </li>
          );
        })}
      </ul>
      {hasMore && (
        <button
          className="show-more-button"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less" : `Show All (${entries.length})`}
        </button>
      )}
      <div className="data-actions">
        <button className="export-button" onClick={handleExport}>
          Export Data
        </button>
        {confirmClear ? (
          <div className="clear-confirm">
            <span>Are you sure?</span>
            <button className="clear-confirm-yes" onClick={handleClear}>
              Yes, delete all
            </button>
            <button
              className="clear-confirm-no"
              onClick={() => setConfirmClear(false)}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            className="clear-button"
            onClick={() => setConfirmClear(true)}
          >
            Clear All Data
          </button>
        )}
      </div>
    </div>
  );
}
export default MoodHistory;

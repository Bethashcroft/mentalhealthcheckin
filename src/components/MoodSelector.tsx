import type { MoodLevel } from "../types";
import moodOptions from "../data/moods";

interface MoodSelectorProps {
  selected: MoodLevel | null;
  onSelect: (level: MoodLevel) => void;
}

function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  return (
    <div className="mood-selector">
      <h2>How are you feeling today?</h2>
      <div className="mood-options">
        {moodOptions.map((option) => (
          <button
            key={option.level}
            className={`mood-button ${selected === option.level ? "selected" : ""}`}
            onClick={() => onSelect(option.level)}
            style={{
              borderColor:
                selected === option.level ? option.color : "transparent",
            }}
          >
            <span className="mood-emoji">{option.emoji}</span>
            <span className="mood-label">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default MoodSelector;

import { useState, useEffect } from "react";
import type { MoodLevel, MoodEntry } from "./types";
import MoodSelector from "./components/MoodSelector";
import useLocalStorage from "./hooks/useLocalStorage";
import NoteInput from "./components/NoteInput";
import MoodHistory from "./components/MoodHistory";
import MoodChart from "./components/MoodChart";
import "./App.css";
import ResourceLinks from "./components/ResourceLinks";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TodaySummary from "./components/TodaySummary";

function App() {
  const [entries, setEntries] = useLocalStorage<MoodEntry[]>(
    "mood-entries",
    [],
  );
  const [darkMode, setDarkMode] = useLocalStorage<boolean>("dark-mode", false);
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);
  const [note, setNote] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const handleSave = () => {
    if (selectedMood === null) return;

    const newEntry: MoodEntry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString().split("T")[0],
      mood: selectedMood,
      note: note.trim() || undefined,
      timestamp: Date.now(),
    };

    setEntries([newEntry, ...entries]);
    setSelectedMood(null);
    setNote("");
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDelete = (id: string) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

  const handleClear = () => {
    setEntries([]);
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />
      <MoodSelector selected={selectedMood} onSelect={setSelectedMood} />
      <NoteInput value={note} onChange={setNote} />

      <div className="save-section">
        <button
          className="save-button"
          onClick={handleSave}
          disabled={selectedMood === null}
        >
          Save Check-In
        </button>
        {showSuccess && <p className="save-success">Check-In saved!</p>}
      </div>
      <TodaySummary entries={entries} />
      <MoodChart entries={entries} />
      <MoodHistory
        entries={entries}
        onDelete={handleDelete}
        onClear={handleClear}
      />
      <ResourceLinks />
      <Footer />
    </div>
  );
}

export default App;

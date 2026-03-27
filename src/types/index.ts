export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface MoodEntry {
  id: string;
  date: string;
  mood: MoodLevel;
  note?: string;
  timestamp: number;
}

export interface MoodOption {
  level: MoodLevel;
  emoji: string;
  label: string;
  color: string;
}

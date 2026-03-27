interface NoteInputProps {
  value: string;
  onChange: (value: string) => void;
}

function NoteInput({ value, onChange }: NoteInputProps) {
  return (
    <div className="note-input">
      <label htmlFor="mood-note">Add a note (optional)</label>
      <textarea
        id="mood-note"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="How are you feeling? What's on your mind?"
        rows={3}
        maxLength={500}
      />
      <span className="char-count">/500</span>
    </div>
  );
}

export default NoteInput;

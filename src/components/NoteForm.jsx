import { useEffect, useState } from "react";

export default function NoteForm({ onAdd, disabled = false, maxLength = 200 }) {
  const [text, setText] = useState("");
  const [charsLeft, setCharsLeft] = useState(maxLength);

  useEffect(() => {
    setCharsLeft(maxLength - text.length);
  }, [text, maxLength]);

  function submit(e) {
    e.preventDefault();
    if (disabled) return;
    const value = text.trim();
    if (!value) return;
    onAdd(value);
    setText("");
  }

  function handleChange(e) {
    if (e.target.value.length > maxLength) return;
    setText(e.target.value);
  }

  return (
    <form className="note-form" onSubmit={submit}>
      <input
        type="text"
        placeholder="Write a note..."
        value={text}
        onChange={handleChange}
        disabled={disabled}
      />
      <div className="form-right">
        <span className="counter">{charsLeft}</span>
        <button type="submit" disabled={disabled || text.trim() === ""}>
          Add
        </button>
      </div>
    </form>
  );
}

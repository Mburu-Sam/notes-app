import { useEffect, useState } from "react";

export default function NoteItem({
  note,
  onDelete,
  onEdit,
  onUpdate,
  isEditing,
  setEditingId,
  readOnly,
  maxLength = 200
}) {
  const [editText, setEditText] = useState(note.text);
  const [charsLeft, setCharsLeft] = useState(maxLength - (note.text?.length || 0));

  useEffect(() => {
    setEditText(note.text);
    setCharsLeft(maxLength - (note.text?.length || 0));
  }, [note.text, maxLength]);

  function handleDelete() {
    onDelete(note.id);
  }

  function handleStartEdit() {
    if (readOnly) return;
    onEdit(note.id);
  }

  function handleSave() {
    const trimmed = editText.trim();
    if (!trimmed) return;
    onUpdate(note.id, trimmed);
  }

  function handleCancel() {
    setEditingId(null);
    setEditText(note.text);
  }

  function handleChange(e) {
    if (e.target.value.length > maxLength) return;
    setEditText(e.target.value);
    setCharsLeft(maxLength - e.target.value.length);
  }

  return (
    <div className="note-item">
      {isEditing ? (
        <div className="edit-area">
          <input value={editText} onChange={handleChange} />
          <div className="edit-controls">
            <span className="counter">{charsLeft}</span>
            <button onClick={handleSave}>Save</button>
            <button onClick={handleCancel} className="muted">Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <div className="note-main">
            <p className="note-text">{note.text}</p>
            <small className="note-date">{note.createdAt}</small>
          </div>

          <div className="note-actions">
            <button onClick={handleStartEdit} disabled={readOnly}>Edit</button>
            <button onClick={handleDelete} className="danger" disabled={readOnly}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
}

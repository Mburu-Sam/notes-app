import { useEffect, useState } from "react";
import NoteForm from "../components/NoteForm.jsx";
import NoteItem from "../components/NoteItem.jsx";

const STORAGE_KEY = "notes_app_v1";
const MAX_LENGTH = 200;

export default function NotesPage() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }
  });

  const [editingId, setEditingId] = useState(null);
  const [readOnly, setReadOnly] = useState(false);
  const [savedFlag, setSavedFlag] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
      setSavedFlag(true);
      const t = setTimeout(() => setSavedFlag(false), 900);
      return () => clearTimeout(t);
    } catch {}
  }, [notes]);

  function addNote(text) {
    const newNote = {
      id: Date.now(),
      text,
      createdAt: new Date().toLocaleString()
    };
    setNotes(prev => [newNote, ...prev]);
  }

  function deleteNote(id) {
    if (readOnly) return;
    const ok = window.confirm("Delete this note?");
    if (!ok) return;
    setNotes(prev => prev.filter(n => n.id !== id));
    if (editingId === id) setEditingId(null);
  }

  function startEdit(id) {
    if (readOnly) return;
    setEditingId(id);
  }

  function updateNote(id, newText) {
    if (readOnly) return;
    setNotes(prev => prev.map(n => n.id === id ? { ...n, text: newText } : n));
    setEditingId(null);
  }

  function clearAll() {
    if (readOnly) return;
    const ok = window.confirm("Clear all notes?");
    if (!ok) return;
    setNotes([]);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setEditingId(null);
  }

  return (
    <div className="notes-container">
      <header className="notes-header">
        <h1>Notes</h1>
        <div className="header-controls">
          <button onClick={() => setReadOnly(r => !r)} className="toggle">
            {readOnly ? "Disable Read Mode" : "Enable Read Mode"}
          </button>
          <button onClick={clearAll} className="danger">Clear All</button>
        </div>
      </header>

      <div className="status-row">
        <div className="left">
          <strong>Total:</strong> {notes.length}
        </div>
        <div className="right">
          {savedFlag && <span className="saved">Saved</span>}
          {readOnly && <span className="readonly">Read only</span>}
        </div>
      </div>

      <section className="form-area">
        <NoteForm onAdd={addNote} disabled={readOnly} maxLength={MAX_LENGTH} />
      </section>

      <section className="list-area">
        {notes.length === 0 && <p className="empty">No notes yet</p>}

        {notes.map(note => (
          <NoteItem
            key={note.id}
            note={note}
            onDelete={deleteNote}
            onEdit={startEdit}
            onUpdate={updateNote}
            isEditing={editingId === note.id}
            setEditingId={setEditingId}
            readOnly={readOnly}
            maxLength={MAX_LENGTH}
          />
        ))}
      </section>
    </div>
  );
}

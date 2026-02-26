import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

interface Note {
  id: number;
  title: string;
  content: string;
}

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchNotes = async (): Promise<void> => {
    try {
      setLoading(true);
      const res = await axios.get<Note[]>(`${API}/notes`);
      setNotes(res.data);
      setError("");
    } catch {
      setError("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (): Promise<void> => {
    if (!title.trim() || !content.trim()) return;

    try {
      await axios.post(`${API}/notes`, { title, content });
      setTitle("");
      setContent("");
      fetchNotes();
    } catch {
      setError("Failed to add note");
    }
  };

  const deleteNote = async (id: number): Promise<void> => {
    try {
      await axios.delete(`${API}/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note.id !== id));
    } catch {
      setError("Failed to delete note");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">
      
      {/* Header */}
      <header className="sticky top-0 bg-white/70 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-slate-800">
            📝 Notes Dashboard
          </h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">

        {/* Create Note */}
        <div className="bg-white/80 backdrop-blur-lg shadow-xl rounded-3xl p-8 mb-12 border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-700 mb-6">
            Create a new note
          </h2>

          <div className="grid gap-4">
            <input
              type="text"
              placeholder="Note title..."
              className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              rows={4}
              placeholder="Write your note..."
              className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <button
              onClick={addNote}
              className="self-start bg-indigo-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-indigo-700 transition shadow-md hover:shadow-lg"
            >
              Add Note
            </button>
          </div>
        </div>

        {/* Status Messages */}
        {loading && (
          <p className="text-slate-500 text-center mb-6">
            Loading notes...
          </p>
        )}

        {error && (
          <p className="text-red-500 text-center mb-6">
            {error}
          </p>
        )}

        {!loading && notes.length === 0 && (
          <div className="text-center text-slate-500 py-12">
            <p className="text-lg">No notes yet</p>
            <p className="text-sm mt-2">Create your first note above 👆</p>
          </div>
        )}

        {/* Notes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {notes.map((note) => (
            <div
              key={note.id}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">
                  {note.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed break-words">
                  {note.content}
                </p>
              </div>

              <button
                onClick={() => deleteNote(note.id)}
                className="mt-6 text-sm text-red-500 hover:text-red-600 font-medium self-start"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}

export default App;
import { useState } from "react";
import { Radio, AlertCircle } from "lucide-react";

export default function AddLiveForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Give the session a title.");
      return;
    }
    if (!/^https?:\/\//i.test(link.trim())) {
      setError("Paste the full Zoom join link, starting with https://");
      return;
    }

    onAdd(title.trim(), link.trim());
    setTitle("");
    setLink("");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Radio size={16} className="text-red-500" />
        <p className="text-sm font-semibold text-slate-900">Add a live Zoom session</p>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-slate-500 mb-1 block">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Live Case Discussion — Articulation Disorders"
            className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400"
          />
        </div>
        <div>
          <label className="text-xs text-slate-500 mb-1 block">Zoom join link</label>
          <input
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="Paste your own Zoom meeting link here"
            className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400"
          />
          <p className="text-xs text-slate-400 mt-1">
            Start or schedule the meeting in your own Zoom account first, then paste the link it gives you.
          </p>
        </div>

        {error && (
          <div className="flex items-start gap-2 text-xs text-red-600 bg-red-50 rounded-lg p-2.5">
            <AlertCircle size={13} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
        >
          Add live session
        </button>
      </div>
    </form>
  );
}

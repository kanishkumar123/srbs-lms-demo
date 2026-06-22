import { useState } from "react";
import { Film, AlertCircle } from "lucide-react";
import { extractYouTubeId } from "../lib/youtube";

export default function AddVideoForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Give the video a title.");
      return;
    }
    const videoId = extractYouTubeId(link);
    if (!videoId) {
      setError("That doesn't look like a YouTube link. Paste the full URL or just the video ID.");
      return;
    }

    onAdd(title.trim(), videoId);
    setTitle("");
    setLink("");
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Film size={16} className="text-blue-600" />
        <p className="text-sm font-semibold text-slate-900">Add a recorded video</p>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-slate-500 mb-1 block">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Pure Tone Audiometry — Recorded Lecture"
            className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400"
          />
        </div>
        <div>
          <label className="text-xs text-slate-500 mb-1 block">YouTube link (unlisted)</label>
          <input
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="Paste the full YouTube link here"
            className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400"
          />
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
          Add video
        </button>
      </div>
    </form>
  );
}

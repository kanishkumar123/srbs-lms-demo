import { Link } from "react-router-dom";
import { Film, Radio, Trash2, ExternalLink, ShieldCheck } from "lucide-react";
import AddVideoForm from "./AddVideoForm";
import AddLiveForm from "./AddLiveForm";

// In the real app, this whole page sits behind a staff login check —
// e.g. a route wrapper that redirects to a login screen unless there's
// an active Supabase session. Left out here so the demo stays focused
// on the video/Zoom management itself, which is what was asked for.
export default function AdminDashboard({ items, addVideo, addLive, removeItem }) {
  return (
    <div className="max-w-4xl mx-auto px-5 py-8">
      <div className="flex items-center gap-2 mb-1">
        <ShieldCheck size={16} className="text-slate-400" />
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
          Staff dashboard · /admin
        </p>
      </div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Manage Sessions</h1>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        <AddVideoForm onAdd={addVideo} />
        <AddLiveForm onAdd={addLive} />
      </div>

      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
        Everything added so far ({items.length})
      </p>

      {items.length === 0 ? (
        <div className="text-center py-12 bg-white border border-dashed border-slate-200 rounded-xl">
          <p className="text-sm text-slate-400">Nothing added yet — use the forms above.</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 px-4 py-3">
              {item.type === "video" ? (
                <Film size={16} className="text-blue-500 shrink-0" />
              ) : (
                <Radio size={16} className="text-red-500 shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-900 font-medium truncate">{item.title}</p>
                <p className="text-xs text-slate-400">
                  {item.type === "video" ? "Recorded video" : "Live Zoom session"} · added{" "}
                  {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>
              <Link
                to={`/session/${item.id}`}
                className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 px-2 py-1.5 shrink-0"
              >
                <ExternalLink size={13} />
                Open
              </Link>
              <button
                onClick={() => {
                  if (confirm(`Remove "${item.title}"?`)) removeItem(item.id);
                }}
                className="text-slate-400 hover:text-red-600 p-1.5 shrink-0"
                aria-label="Remove"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

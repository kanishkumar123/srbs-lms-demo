import { Link } from "react-router-dom";
import { Film, Radio, PlayCircle } from "lucide-react";

// This is what a staff member (or a substitute who's never seen this
// system before) opens on the smart board or projector. No login forms,
// no add/delete buttons cluttering the view — just find the session and
// open it. The /admin dashboard is where the actual scheduling happens,
// ahead of time, from a cabin or home.
export default function BrowseSessions({ items }) {
  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-1">Today's Sessions</h1>
      <p className="text-slate-500 text-sm mb-6">
        Open a session below to present it on the board or projector.
      </p>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-white border border-dashed border-slate-200 rounded-xl">
          <p className="text-sm text-slate-400">
            No sessions added yet. Go to the admin dashboard to add one.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Link
              key={item.id}
              to={`/session/${item.id}`}
              className="block bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                {item.type === "video" ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">
                    <Film size={11} /> Recorded
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                    <Radio size={11} className="animate-pulse" /> Live
                  </span>
                )}
              </div>
              <p className="text-slate-900 font-medium mb-1">{item.title}</p>
              <div className="flex items-center gap-1.5 text-sm text-slate-400">
                <PlayCircle size={14} />
                Tap to open
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

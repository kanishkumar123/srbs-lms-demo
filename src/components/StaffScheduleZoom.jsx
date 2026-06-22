import { useState } from "react";
import { LinkIcon, Info } from "lucide-react";

// This is the OTHER half of the Zoom flow — what a staff member sees when
// THEY schedule a live session, rather than what someone sees joining one.
// In the real app this form would save straight to the session row in
// Supabase. There's no Zoom API call anywhere in this component — they
// just paste in a link they already created themselves in the Zoom app.
export default function StaffScheduleZoom({ onSave }) {
  const [link, setLink] = useState("");
  const [saved, setSaved] = useState(false);

  function handleSave(e) {
    e.preventDefault();
    if (!link.trim()) return;
    onSave?.(link.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex items-start gap-2 mb-4 text-xs text-slate-500 bg-slate-50 rounded-lg p-3">
        <Info size={14} className="mt-0.5 shrink-0" />
        <span>
          Open the Zoom app, start or schedule a meeting under your own account,
          copy the invite link it gives you, and paste it below. That's it —
          no login to anything else required.
        </span>
      </div>

      <form onSubmit={handleSave} className="flex gap-2">
        <div className="relative flex-1">
          <LinkIcon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="Paste your Zoom join link here"
            className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:border-blue-400"
          />
        </div>
        <button
          type="submit"
          className="bg-slate-900 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-slate-800 transition-colors shrink-0"
        >
          {saved ? "Saved ✓" : "Attach to session"}
        </button>
      </form>
    </div>
  );
}

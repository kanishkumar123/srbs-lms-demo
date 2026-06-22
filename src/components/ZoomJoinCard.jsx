import { Video, Radio, Copy, Check } from "lucide-react";
import { useState } from "react";

// No Zoom login, no API call — title and link are exactly what the
// staff member typed into the admin dashboard. Clicking Join just opens
// whatever URL they pasted in, hosted under their own Zoom account.
export default function ZoomJoinCard({ title, zoomJoinUrl }) {
  const [copied, setCopied] = useState(false);

  function copyLink() {
    navigator.clipboard.writeText(zoomJoinUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50 p-6">
      <div className="flex items-center gap-2 mb-3">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-100 px-2.5 py-1 rounded-full">
          <Radio size={12} className="animate-pulse" />
          Live session
        </span>
      </div>

      <p className="text-sm text-slate-700 font-medium mb-4">{title}</p>

      <div className="flex gap-2">
        <a
          href={zoomJoinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
        >
          <Video size={16} />
          Join Live Class
        </a>
        <button
          onClick={copyLink}
          className="flex items-center gap-2 border border-blue-200 text-blue-700 text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-blue-100 transition-colors"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}

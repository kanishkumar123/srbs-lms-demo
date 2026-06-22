import YouTubeEmbed from "./YouTubeEmbed";
import ZoomJoinCard from "./ZoomJoinCard";
import StaffScheduleZoom from "./StaffScheduleZoom";
import { ArrowLeft } from "lucide-react";

export default function SessionViewer({ session, onBack }) {
  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-6"
      >
        <ArrowLeft size={15} />
        Back to sessions
      </button>

      <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">
        {session.courseTitle} · Session {session.sessionNumber}
      </p>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">{session.title}</h1>

      {session.youtubeVideoId && (
        <YouTubeEmbed videoId={session.youtubeVideoId} title={session.title} />
      )}

      {session.zoomJoinUrl && (
        <>
          <ZoomJoinCard session={session} />
          <div className="mt-8">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
              Staff view — how this link got attached
            </p>
            <StaffScheduleZoom
              onSave={(link) => console.log("Would save to Supabase:", link)}
            />
          </div>
        </>
      )}
    </div>
  );
}

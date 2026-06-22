import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import YouTubeEmbed from "./YouTubeEmbed";
import ZoomJoinCard from "./ZoomJoinCard";

export default function PresentView({ getItem }) {
  const { id } = useParams();
  const item = getItem(id);

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-8">
        <Link to="/" className="text-sm text-blue-600">
          &larr; Back to sessions
        </Link>
        <p className="text-slate-500 mt-4">That session doesn't exist (anymore).</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      <Link to="/" className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-6">
        <ArrowLeft size={15} />
        Back to sessions
      </Link>

      <h1 className="text-2xl font-bold text-slate-900 mb-6">{item.title}</h1>

      {item.type === "video" ? (
        <YouTubeEmbed videoId={item.youtubeVideoId} title={item.title} />
      ) : (
        <ZoomJoinCard title={item.title} zoomJoinUrl={item.zoomJoinUrl} />
      )}
    </div>
  );
}

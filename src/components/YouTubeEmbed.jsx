// Embeds a YouTube video for in-session viewing.
//
// IMPORTANT — read this before assuming this removes ads:
// Whether an ad shows depends on whether the *channel* the video is
// uploaded to has monetization enabled — not on anything in this embed.
// If your institution uploads to a dedicated channel and never turns on
// monetization, there is nothing for an ad to attach to, regardless of
// embed settings. This component still uses the privacy-enhanced domain
// and clean params because they remove YouTube's tracking cookies and
// most of the suggested-video clutter, which matters for a classroom
// tool even though it isn't an ad-blocking trick.
export default function YouTubeEmbed({ videoId, title }) {
  // youtube-nocookie.com = privacy-enhanced mode, no tracking cookies
  // until the viewer actually clicks play.
  const params = new URLSearchParams({
    modestbranding: "1", // smaller YouTube logo
    rel: "0", // limits end-of-video suggestions to the same channel
    fs: "1", // allow fullscreen — needed for projector/board use
  });

  const src = `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black">
      <iframe
        src={src}
        title={title}
        className="absolute inset-0 w-full h-full"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        frameBorder="0"
      />
    </div>
  );
}

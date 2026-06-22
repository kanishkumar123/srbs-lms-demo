// Staff will paste all kinds of things here — a full watch URL, a
// shortened youtu.be link, an embed URL, or just the raw ID. This pulls
// the 11-character video ID out of whatever they paste, or returns null
// if it doesn't look like YouTube at all so the form can show an error.
export function extractYouTubeId(input) {
  if (!input) return null;
  const trimmed = input.trim();

  // Already just a bare ID (11 chars, the standard YouTube ID length)
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  const patterns = [
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube-nocookie\.com\/embed\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match) return match[1];
  }

  return null;
}

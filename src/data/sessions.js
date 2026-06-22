// In the real app, this comes from Supabase. Each session row has a
// youtube_video_id (just the ID, not the full URL) for prerecorded
// content, and a zoom_join_url that the teaching staff member pastes in
// themselves after creating their own Zoom meeting under their own account.
// That second field being "whatever link a staff member pasted in" is the
// whole trick — there's no Zoom API integration needed for this to work.

export const SESSIONS = [
  {
    id: "s1",
    courseTitle: "Audiology Fundamentals",
    sessionNumber: 3,
    title: "Pure Tone Audiometry — Recorded Lecture",
    date: "2026-07-02",
    staffName: "Dr. Meera Krishnan",
    // Replace with your own unlisted video's ID — the part after watch?v=
    youtubeVideoId: "i_CijGuk7fw",
    zoomJoinUrl: null,
    isLive: false,
  },
  {
    id: "s2",
    courseTitle: "Speech Pathology II",
    sessionNumber: 7,
    title: "Live Case Discussion — Articulation Disorders",
    date: "2026-07-03",
    staffName: "Dr. Arjun Nair",
    youtubeVideoId: null,
    // This is exactly what a staff member pastes in after creating their
    // own Zoom meeting — a normal join link, nothing special about it.
    zoomJoinUrl:
      "https://us05web.zoom.us/j/84727308763?pwd=lvADhP2gkOMnqAsgvuea7iGcYpuCcF.1",
    isLive: true,
  },
  {
    id: "s3",
    courseTitle: "Audiology Fundamentals",
    sessionNumber: 4,
    title: "Hearing Aid Calibration — Recorded Demo",
    date: "2026-07-04",
    staffName: "Dr. Meera Krishnan",
    youtubeVideoId: "dQw4w9WgXcQ",
    zoomJoinUrl: null,
    isLive: false,
  },
];

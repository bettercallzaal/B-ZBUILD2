/* ------------------------------------------------------------------ */
/*  B&Z Builds - one entry per build made together                    */
/*  Add a build here and /builds shows a card for it                  */
/* ------------------------------------------------------------------ */

export type Build = {
  /** Unique slug, lowercase with hyphens */
  id: string;
  name: string;
  /** One line, plain text */
  summary: string;
  /** YYYY-MM-DD */
  date: string;
  /** Display date, e.g. "21 Oct 2026" */
  label: string;
  /** Where to see it running or watch it */
  liveUrl: string;
  liveLabel: string;
  /** Source repo, if the build has one */
  repoUrl?: string;
};

/* Newest first */
export const builds: Build[] = [
  {
    id: "2026-10-21-bz-builds-live",
    name: "B&Z Builds live session, 21 Oct 2026",
    summary:
      "The ZAO TCG card generator pitch, Zaal's Hypersnap node, and his agent workflow on screen.",
    date: "2026-10-21",
    label: "21 Oct 2026",
    liveUrl: "/streams/2026-10-21",
    liveLabel: "Stream page",
    repoUrl: "https://github.com/bettercallzaal/B-ZBUILD2",
  },
  {
    id: "2026-02-18-bz-builds-live",
    name: "B&Z Builds live session, 18 Feb 2026",
    summary:
      "Zaal and Ohnahji B building together on stream, the live build-with-Claude format.",
    date: "2026-02-18",
    label: "18 Feb 2026",
    liveUrl: "https://www.youtube.com/watch?v=UyCWXzldowg",
    liveLabel: "Watch on YouTube",
  },
  {
    id: "bz-builds-site",
    name: "B&Z Builds site",
    summary:
      "The public home for the show, where everything built on stream lands.",
    date: "2025-09-22",
    label: "22 Sep 2025",
    liveUrl: "https://b-zbuild-2.vercel.app",
    liveLabel: "Live site",
    repoUrl: "https://github.com/bettercallzaal/B-ZBUILD2",
  },
];

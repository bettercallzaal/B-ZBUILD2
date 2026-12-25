import type { Metadata } from "next";
import Link from "next/link";
import { streamLog, watchUrl, type LoggedStream } from "@/data/stream-log";

/* ------------------------------------------------------------------ */
/*  Every Ohnahji B stream, from src/data/stream-log.ts                */
/*  The ones with BetterCallZaal first, then everything else           */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title: "Every stream - B&Z Builds",
  description: "Every Ohnahji B stream on Twitch and YouTube in one list, with the BetterCallZaal ones first.",
};

function label(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function length(min: number) {
  return min >= 60 ? `${Math.floor(min / 60)}h ${min % 60}m` : `${min}m`;
}

function Row({ s }: { s: LoggedStream }) {
  return (
    <li className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 border-b border-white/10 py-3">
      <span className="text-sm text-white/40 sm:w-28 shrink-0">{label(s.date)}</span>
      <a href={watchUrl(s)} className="flex-1 hover:text-white text-white/80">
        {s.title}
        {s.zaal === "likely" && <span className="ml-2 text-xs text-white/40">(likely, not checked)</span>}
      </a>
      <span className="text-xs text-white/40 shrink-0 flex gap-3">
        {length(s.minutes)}
        {s.youtubeId && <a href={`https://www.youtube.com/watch?v=${s.youtubeId}`} className="underline hover:text-white">YouTube</a>}
        {s.twitchId && <a href={`https://www.twitch.tv/videos/${s.twitchId}`} className="underline hover:text-white">Twitch</a>}
      </span>
    </li>
  );
}

export default function StreamLogPage() {
  const withZaal = streamLog.filter((s) => s.zaal !== "no");
  const rest = streamLog.filter((s) => s.zaal === "no");
  return (
    <main className="min-h-screen bg-[#0d1117] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <Link href="/" className="text-sm text-white/50 hover:text-white">
          &larr; Back home
        </Link>
        <h1 className="mt-6 text-3xl sm:text-4xl font-bold">
          <span className="text-[#e0ddaa]">Every</span> <span className="text-[#F1C40F]">stream</span>
        </h1>
        <p className="mt-3 text-white/60 max-w-2xl">
          Ohnahji B streams and videos on Twitch and YouTube as of 19 Dec, {streamLog.length} in all, without Shorts or Twitch highlights. The ones with BetterCallZaal come first.
        </p>

        <h2 className="mt-10 text-xl font-semibold text-[#e0ddaa]">With BetterCallZaal ({withZaal.length})</h2>
        <ul className="mt-2">
          {withZaal.map((s) => (
            <Row key={watchUrl(s)} s={s} />
          ))}
        </ul>

        <h2 className="mt-12 text-xl font-semibold text-[#e0ddaa]">Everything else ({rest.length})</h2>
        <ul className="mt-2">
          {rest.map((s) => (
            <Row key={watchUrl(s)} s={s} />
          ))}
        </ul>
      </div>
    </main>
  );
}

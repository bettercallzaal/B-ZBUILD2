import type { Metadata } from "next";
import Link from "next/link";
import { builds } from "@/data/builds";

/* ------------------------------------------------------------------ */
/*  B&Z Builds - builds and live sessions, one card each, from src/data/builds.ts  */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title: "Builds - B&Z Builds",
  description:
    "The builds and live build sessions of BetterCallZaal and Ohnahji B, one card each.",
};

export default function BuildsPage() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <Link href="/" className="text-sm text-white/50 hover:text-white">
          &larr; Back home
        </Link>

        <h1 className="mt-6 text-3xl sm:text-4xl font-bold">
          <span className="text-[#e0ddaa]">B&amp;Z</span>{" "}
          <span className="text-[#F1C40F]">Builds</span>
        </h1>
        <p className="mt-3 text-white/60 max-w-2xl">
          The builds and live build sessions of{" "}
          <a href="https://x.com/bettercallzaal" className="hover:text-white">
            BetterCallZaal
          </a>{" "}
          of The ZAO and{" "}
          <a href="https://x.com/Ohnahji" className="hover:text-white">
            Ohnahji B
          </a>{" "}
          of Ohnahji University, one card each. New ones get added as they
          ship.
        </p>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {builds.map((b) => (
            <li
              key={b.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col"
            >
              <p className="text-xs uppercase tracking-wider text-white/40">
                {b.label}
              </p>
              <h2 className="mt-2 text-lg font-semibold text-[#e0ddaa]">
                {b.name}
              </h2>
              <p className="mt-2 text-white/60 text-sm flex-1">{b.summary}</p>
              <p className="mt-4 text-sm flex gap-4">
                {b.liveUrl.startsWith("/") ? (
                  <Link href={b.liveUrl} className="underline hover:text-white">
                    {b.liveLabel}
                  </Link>
                ) : (
                  <a href={b.liveUrl} className="underline hover:text-white">
                    {b.liveLabel}
                  </a>
                )}
                {b.repoUrl && (
                  <a href={b.repoUrl} className="underline hover:text-white">
                    Repo
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

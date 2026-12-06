"use client";

import { useFormatter } from "next-intl";
import { createContext, useContext } from "react";

import { profile } from "@/content/profile";
import type { LiveData, RepoStat } from "@/lib/live-data";

const LiveDataContext = createContext<LiveData>({ repos: {}, packages: {} });

/** Hands the numbers fetched on the server to the client sections. */
export function LiveDataProvider({
  value,
  children,
}: {
  value: LiveData;
  children: React.ReactNode;
}) {
  return <LiveDataContext value={value}>{children}</LiveDataContext>;
}

export const useLiveData = () => useContext(LiveDataContext);

/** Stars and last push of a public repository, when GitHub answered. */
export function useRepoStat(url?: string): RepoStat | undefined {
  const { repos } = useLiveData();
  return url ? repos[url.toLowerCase()] : undefined;
}

/**
 * Absolute date in the reader's language, in a fixed time zone so the
 * server and the client always print the same day. Abbreviated months drop
 * their dot ("27 de set de 2026").
 */
export function useFormatDate() {
  const format = useFormatter();
  return (iso: string) =>
    format
      .dateTime(new Date(iso), {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: profile.timezone,
      })
      .replace(/\./g, "");
}

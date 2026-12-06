"use client";

import { createContext, useContext } from "react";

import type { LiveData } from "@/lib/live-data";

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

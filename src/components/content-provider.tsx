"use client";

import { createContext, use, useMemo } from "react";
import type { IconType } from "react-icons";

import type { Content, SerializedContent } from "@/content";
import { technologies } from "@/content/technologies";

const ContentContext = createContext<Content | null>(null);

const icons = new Map<string, IconType>(
  technologies.map((t) => [t.id, t.icon]),
);

/**
 * Hands the client the content of the page's language only, worked out on the
 * server, so the other languages never reach the browser bundle. Technology
 * icons are components, so they are put back here by id.
 */
export function ContentProvider({
  content,
  children,
}: {
  content: SerializedContent;
  children: React.ReactNode;
}) {
  const value = useMemo(
    () => ({
      ...content,
      technologies: content.technologies.map((t) => ({
        ...t,
        icon: icons.get(t.id)!,
      })),
    }),
    [content],
  ) as Content;
  return <ContentContext value={value}>{children}</ContentContext>;
}

/** Content of the page's language. */
export function useContent() {
  const content = use(ContentContext);
  if (!content) throw new Error("useContent needs a ContentProvider");
  return content;
}

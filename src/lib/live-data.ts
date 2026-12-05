import "server-only";

import { z } from "zod";

import { packages } from "@/content/open-source";

/**
 * Public numbers from GitHub and pub.dev, fetched on the server and cached
 * for a day. Every field is optional: when an API is down, rate limited or
 * answers in an unexpected shape, the UI falls back to the static content.
 */
export type RepoStat = { stars: number; pushedAt: string };

export type PackageStat = {
  points: number;
  maxPoints: number;
  likes: number;
  downloads30d: number;
  version?: string;
};

export type LiveData = {
  /** When the numbers were last fetched (only when at least one source answered). */
  fetchedAt?: string;
  publicRepos?: number;
  totalStars?: number;
  lastPush?: { repo: string; at: string };
  /** Keyed by lowercase repository URL. */
  repos: Record<string, RepoStat>;
  /** Keyed by package name. */
  packages: Record<string, PackageStat>;
};

export const GITHUB_USER = "dariomatias-dev";
const DAY_IN_SECONDS = 60 * 60 * 24;
const TIMEOUT_MS = 8000;

const githubUser = z.object({ public_repos: z.number() });

const githubRepos = z.array(
  z.object({
    name: z.string(),
    html_url: z.string(),
    stargazers_count: z.number(),
    pushed_at: z.string(),
    fork: z.boolean(),
  }),
);

const pubScore = z.object({
  grantedPoints: z.number(),
  maxPoints: z.number(),
  likeCount: z.number(),
  downloadCount30Days: z.number(),
});

const pubInfo = z.object({ latest: z.object({ version: z.string() }) });

/** Fetches and validates JSON, returning `null` on any network, HTTP or shape failure. */
async function fetchJson<T>(
  url: string,
  schema: z.ZodType<T>,
): Promise<T | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "portfolio-site",
        ...(token && url.startsWith("https://api.github.com/")
          ? { Authorization: `Bearer ${token}` }
          : {}),
      },
      next: { revalidate: DAY_IN_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const parsed = schema.safeParse(await res.json());
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

async function getPackageStat(name: string): Promise<PackageStat | null> {
  const [score, info] = await Promise.all([
    fetchJson(`https://pub.dev/api/packages/${name}/score`, pubScore),
    fetchJson(`https://pub.dev/api/packages/${name}`, pubInfo),
  ]);
  if (!score) return null;
  return {
    points: score.grantedPoints,
    maxPoints: score.maxPoints,
    likes: score.likeCount,
    downloads30d: score.downloadCount30Days,
    version: info?.latest.version,
  };
}

export async function getLiveData(): Promise<LiveData> {
  const pubNames: string[] = packages
    .filter((p) => p.registry === "pub.dev")
    .map((p) => p.name);

  const [user, repoList, pubStats] = await Promise.all([
    fetchJson(`https://api.github.com/users/${GITHUB_USER}`, githubUser),
    fetchJson(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`,
      githubRepos,
    ),
    Promise.all(pubNames.map(getPackageStat)),
  ]);

  const repos: Record<string, RepoStat> = {};
  for (const r of repoList ?? []) {
    repos[r.html_url.toLowerCase()] = {
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
    };
  }

  const pkgs: Record<string, PackageStat> = {};
  pubNames.forEach((name, i) => {
    const stat = pubStats[i];
    if (stat) pkgs[name] = stat;
  });

  const lastOwn = (repoList ?? []).find(
    (r) => !r.fork && r.name !== GITHUB_USER,
  );
  const answered = Boolean(user || repoList || Object.keys(pkgs).length);

  return {
    fetchedAt: answered ? new Date().toISOString() : undefined,
    publicRepos: user?.public_repos,
    totalStars: repoList?.reduce((sum, r) => sum + r.stargazers_count, 0),
    lastPush: lastOwn
      ? { repo: lastOwn.name, at: lastOwn.pushed_at }
      : undefined,
    repos,
    packages: pkgs,
  };
}

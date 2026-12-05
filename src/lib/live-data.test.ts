import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { packages } from "@/content/open-source";
import {
  githubRepos,
  githubUser,
  pubInfo,
  pubScore,
} from "@/test/fixtures/live-data";

import { getLiveData } from "./live-data";

vi.mock("server-only", () => ({}));

type Route = {
  match: (url: string) => boolean;
  respond: () => Response | Promise<Response>;
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const pubNames = packages
  .filter((p) => p.registry === "pub.dev")
  .map((p) => p.name);

const github = {
  user: (url: string) => url.endsWith("/users/dariomatias-dev"),
  repos: (url: string) => url.includes("/users/dariomatias-dev/repos"),
};
const pub = {
  score: (url: string) =>
    url.startsWith("https://pub.dev/") && url.endsWith("/score"),
  info: (url: string) =>
    url.startsWith("https://pub.dev/") && !url.endsWith("/score"),
};

const healthyRoutes: Route[] = [
  { match: github.user, respond: () => json(githubUser) },
  { match: github.repos, respond: () => json(githubRepos) },
  { match: pub.score, respond: () => json(pubScore) },
  { match: pub.info, respond: () => json(pubInfo) },
];

function mockFetch(routes: Route[]) {
  const fetchMock = vi.fn(
    async (input: string | URL | Request, _init?: RequestInit) => {
      const url = String(input);
      const route = routes.find((r) => r.match(url));
      return route ? route.respond() : json({ message: "Not Found" }, 404);
    },
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

const override = (
  match: Route["match"],
  respond: Route["respond"],
): Route[] => [{ match, respond }, ...healthyRoutes];

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-05T12:00:00Z"));
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe("getLiveData", () => {
  it("combines GitHub and pub.dev numbers when every source answers", async () => {
    mockFetch(healthyRoutes);

    const data = await getLiveData();

    expect(data.fetchedAt).toBe("2026-12-05T12:00:00.000Z");
    expect(data.publicRepos).toBe(59);
    expect(data.totalStars).toBe(18);
    expect(data.repos["https://github.com/dariomatias-dev/go-pkg"]).toEqual({
      stars: 12,
      pushedAt: "2026-12-02T10:00:00Z",
    });
    expect(Object.keys(data.packages)).toEqual(pubNames);
    expect(data.packages[pubNames[0]!]).toEqual({
      points: 150,
      maxPoints: 160,
      likes: 42,
      downloads30d: 1234,
      version: "1.2.3",
    });
  });

  it("reports the last push from an own repository, skipping forks and the profile repo", async () => {
    mockFetch(healthyRoutes);

    const { lastPush } = await getLiveData();

    expect(lastPush).toEqual({ repo: "Go-PKG", at: "2026-12-02T10:00:00Z" });
  });

  it("only queries pub.dev for pub.dev packages", async () => {
    const fetchMock = mockFetch(healthyRoutes);

    await getLiveData();

    const pubUrls = fetchMock.mock.calls
      .map(([u]) => String(u))
      .filter((u) => u.includes("pub.dev"));
    expect(pubUrls).toHaveLength(pubNames.length * 2);
    expect(pubUrls.some((u) => u.includes("go-validators"))).toBe(false);
  });

  it("falls back to empty data when every source fails", async () => {
    mockFetch([]);

    const data = await getLiveData();

    expect(data).toEqual({
      fetchedAt: undefined,
      publicRepos: undefined,
      totalStars: undefined,
      lastPush: undefined,
      repos: {},
      packages: {},
    });
  });

  it("treats network errors as missing data", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new TypeError("fetch failed")),
    );

    const data = await getLiveData();

    expect(data.fetchedAt).toBeUndefined();
    expect(data.repos).toEqual({});
  });

  it("ignores responses with an unexpected shape", async () => {
    mockFetch(override(github.repos, () => json([{ name: "broken" }])));

    const data = await getLiveData();

    expect(data.publicRepos).toBe(59);
    expect(data.totalStars).toBeUndefined();
    expect(data.lastPush).toBeUndefined();
    expect(data.repos).toEqual({});
  });

  it("keeps the GitHub numbers when pub.dev is down", async () => {
    mockFetch(override(pub.score, () => json({}, 503)));

    const data = await getLiveData();

    expect(data.publicRepos).toBe(59);
    expect(data.packages).toEqual({});
    expect(data.fetchedAt).toBeDefined();
  });

  it("keeps package scores when the version lookup fails", async () => {
    mockFetch(override(pub.info, () => json({}, 500)));

    const data = await getLiveData();

    expect(data.packages[pubNames[0]!]).toMatchObject({
      points: 150,
      version: undefined,
    });
  });

  it("marks data as fetched when only pub.dev answers", async () => {
    mockFetch(
      healthyRoutes.filter(
        (r) => r.match === pub.score || r.match === pub.info,
      ),
    );

    const data = await getLiveData();

    expect(data.fetchedAt).toBeDefined();
    expect(data.publicRepos).toBeUndefined();
  });

  it("sends the GitHub token to GitHub only", async () => {
    vi.stubEnv("GITHUB_TOKEN", "secret-token");
    const fetchMock = mockFetch(healthyRoutes);

    await getLiveData();

    for (const [input, init] of fetchMock.mock.calls) {
      const headers = init?.headers as Record<string, string>;
      const isGithub = String(input).startsWith("https://api.github.com/");
      expect(headers.Authorization).toBe(
        isGithub ? "Bearer secret-token" : undefined,
      );
    }
  });

  it("sends no authorization header without a token", async () => {
    vi.stubEnv("GITHUB_TOKEN", "");
    const fetchMock = mockFetch(healthyRoutes);

    await getLiveData();

    for (const [, init] of fetchMock.mock.calls) {
      expect(init?.headers).not.toHaveProperty("Authorization");
    }
  });

  it("caches responses for a day", async () => {
    const fetchMock = mockFetch(healthyRoutes);

    await getLiveData();

    for (const [, init] of fetchMock.mock.calls) {
      expect(init).toMatchObject({ next: { revalidate: 86_400 } });
    }
  });
});

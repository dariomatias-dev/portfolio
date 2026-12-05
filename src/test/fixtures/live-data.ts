/** Minimal, realistic API payloads used to mock `fetch` in live data tests. */
export const githubUser = { public_repos: 59, login: "dariomatias-dev" };

export const githubRepos = [
  {
    name: "dariomatias-dev",
    html_url: "https://github.com/dariomatias-dev/dariomatias-dev",
    stargazers_count: 1,
    pushed_at: "2026-12-04T10:00:00Z",
    fork: false,
  },
  {
    name: "forked-lib",
    html_url: "https://github.com/dariomatias-dev/forked-lib",
    stargazers_count: 0,
    pushed_at: "2026-12-03T10:00:00Z",
    fork: true,
  },
  {
    name: "Go-PKG",
    html_url: "https://github.com/dariomatias-dev/Go-PKG",
    stargazers_count: 12,
    pushed_at: "2026-12-02T10:00:00Z",
    fork: false,
  },
  {
    name: "mac-docs",
    html_url: "https://github.com/dariomatias-dev/mac-docs",
    stargazers_count: 5,
    pushed_at: "2026-11-30T10:00:00Z",
    fork: false,
  },
];

export const pubScore = {
  grantedPoints: 150,
  maxPoints: 160,
  likeCount: 42,
  downloadCount30Days: 1234,
};

export const pubInfo = {
  name: "scroll_infinity",
  latest: { version: "1.2.3" },
};

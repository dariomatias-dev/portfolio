/**
 * Conventional Commits, with the subject capped at 72 characters so it is
 * not cut in `git log --oneline` or on GitHub, and body lines at 80 so the
 * message reads in a terminal. The same limits as the author's other
 * repositories.
 */
const config = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "header-max-length": [2, "always", 72],
    "body-max-line-length": [2, "always", 80],
    "body-leading-blank": [2, "always"],
    "footer-leading-blank": [2, "always"],
  },
};

export default config;

import { vi } from "vitest";

/**
 * Stand-in for `next/navigation`, for components that use next-intl's
 * navigation APIs. Use with `vi.mock("next/navigation", () => import("@/test/next-navigation"))`
 * and change `navigation` per test.
 */
export const navigation = {
  pathname: "/en",
  params: { locale: "en" } as Record<string, string>,
};

export const usePathname = () => navigation.pathname;
export const useParams = () => navigation.params;
export const useSearchParams = () => new URLSearchParams();
export const useRouter = () => ({
  push: vi.fn(),
  replace: vi.fn(),
  prefetch: vi.fn(),
  back: vi.fn(),
  refresh: vi.fn(),
});
export const redirect = vi.fn();
export const permanentRedirect = vi.fn();
export const notFound = vi.fn();

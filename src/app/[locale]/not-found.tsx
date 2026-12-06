import { useLocale, useTranslations } from "next-intl";

import {
  IconArrowRight,
  IconGitHub,
  IconLinkedIn,
  IconMail,
} from "@/components/icons";
import { Logo } from "@/components/logo";
import { getContent, mailto } from "@/content";
import { profile } from "@/content/profile";
import { Link } from "@/i18n/navigation";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * 404 in the site's own voice: an oversized outlined "404" that fills in,
 * closed by the brand's square full stop with the pulse it is born with in
 * the intro. Below, a short way back, the featured projects to jump into
 * and a way to get in touch.
 */
export default function NotFound() {
  const t = useTranslations("notFound");
  const tCommon = useTranslations("common");
  const content = getContent(useLocale());
  const featured = content.projects.filter((p) => p.featured);

  const contacts = [
    {
      href: mailto(content.profile.mailSubject),
      label: t("email"),
      Icon: IconMail,
    },
    { href: profile.github, label: "GitHub", Icon: IconGitHub },
    { href: profile.linkedin, label: "LinkedIn", Icon: IconLinkedIn },
  ];

  return (
    <main
      id="content"
      className="relative isolate flex min-h-dvh flex-col overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 45% at 80% 30%, rgb(143 124 245 / 0.16), transparent 70%)",
        }}
      />

      <header className="container-page flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link href="/" className="flex items-center gap-3">
          <Logo id="logo-404" className="h-9 w-9" />
          <span className="text-sm font-medium">{profile.name}</span>
        </Link>
        <span className="label-mono">{t("error")}</span>
      </header>

      <div className="container-page flex flex-1 flex-col justify-center py-8 md:py-10">
        <p
          aria-hidden
          className="pointer-events-none flex items-end text-[clamp(5.5rem,min(30vw,30dvh),24rem)] leading-[0.8] font-semibold tracking-[-0.08em]"
        >
          <span className="-mx-[0.1em] -mb-[0.06em] flex overflow-hidden px-[0.1em] pb-[0.06em]">
            <span className="nf-rise relative inline-block">
              <span className="text-transparent [-webkit-text-stroke:1px_var(--line-strong)]">
                404
              </span>
              <span
                className="nf-fill absolute inset-0 text-fg"
                style={{ animationDelay: "500ms" }}
              >
                404
              </span>
            </span>
          </span>
          <span className="relative mb-[0.06em] ml-[0.11em] inline-block h-[0.15em] w-[0.15em] shrink-0">
            <span className="absolute -inset-[0.6em] rounded-full bg-accent/25 blur-3xl" />
            <span
              className="nf-ring absolute inset-0 rounded-[0.03em] border border-accent/60"
              style={{ animationDelay: "1700ms" }}
            />
            <span
              className="nf-pop absolute inset-0 rounded-[0.025em] bg-accent"
              style={{ animationDelay: "1600ms" }}
            />
          </span>
        </p>

        <div className="mt-8 grid gap-10 border-t border-line pt-8 md:mt-10 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-6">
            <h1 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.05] font-medium tracking-[-0.04em] text-balance">
              {t("title")}
            </h1>
            <p className="mt-3 max-w-md leading-relaxed text-pretty text-soft">
              {t("description")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-fg pr-1.5 pl-6 text-sm font-medium text-bg transition-[scale] duration-300 active:scale-[0.98]"
              >
                {t("backHome")}
                <span
                  className="grid h-9 w-9 place-items-center rounded-full bg-bg text-fg"
                  aria-hidden
                >
                  <IconArrowRight className="h-3.5 w-3.5 transition-[translate] duration-500 ease-out-expo group-hover:translate-x-0.5" />
                </span>
              </Link>
              <Link
                href={{ pathname: "/", hash: "projects" }}
                className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-sm transition-colors duration-300 hover:border-fg"
              >
                {t("viewProjects")}
              </Link>
            </div>
          </div>

          <nav
            className="md:col-span-6 lg:col-span-5 lg:col-start-8"
            aria-labelledby="not-found-suggestions"
          >
            <p id="not-found-suggestions" className="label-mono">
              {t("suggestions")}
            </p>
            <ol className="mt-3 border-t border-line">
              {featured.map((p, i) => (
                <li key={p.slug} className="border-b border-line">
                  <Link
                    href={{
                      pathname: "/projects/[slug]",
                      params: { slug: p.slug },
                    }}
                    className="group grid grid-cols-[2rem_1fr_auto] items-center gap-3 py-2.5 outline-offset-4"
                  >
                    <span className="text-xs text-faint tabular-nums">
                      {pad(i + 1)}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-lg font-medium tracking-[-0.03em] transition-[translate] duration-500 ease-out-expo group-hover:translate-x-1">
                        {p.name}
                      </span>
                      <span className="block truncate text-sm text-muted">
                        {p.kind}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="grid h-9 w-9 place-items-center rounded-full border border-line text-faint transition-[background-color,border-color,color] duration-300 group-hover:border-fg group-hover:bg-fg group-hover:text-bg"
                    >
                      <IconArrowRight className="h-3.5 w-3.5 transition-[rotate] duration-500 ease-out-expo group-hover:-rotate-45" />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-5">
          <p className="text-sm text-muted">{t("contactPrompt")}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {contacts.map(({ href, label, Icon }) => {
              const external = href.startsWith("http");
              return (
                <li key={label}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-2 text-soft transition-colors duration-300 hover:text-fg"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                    {external && (
                      <span className="sr-only">
                        {" "}
                        {tCommon("opensInNewTab")}
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </main>
  );
}

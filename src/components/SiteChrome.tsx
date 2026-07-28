import Link from "next/link";
import {
  homePath,
  otherLocale,
  privacyPath,
  type Dictionary,
  type Locale,
} from "@/lib/i18n";

export function SiteHeader({
  locale,
  t,
  langHref,
}: {
  locale: Locale;
  t: Dictionary;
  langHref?: string;
}) {
  const next = otherLocale(locale);
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 md:px-10">
      <Link
        href={homePath(locale)}
        className="font-[family-name:var(--font-orbitron)] text-sm font-bold tracking-[0.25em] text-cyan"
      >
        POLA RUSH
      </Link>
      <nav className="flex items-center gap-4 text-sm text-muted sm:gap-5">
        <a href="#features" className="transition hover:text-fg">
          {t.navFeatures}
        </a>
        <Link href={privacyPath(locale)} className="transition hover:text-fg">
          {t.navPrivacy}
        </Link>
        <a
          href="mailto:opolo021@gmail.com"
          className="hidden transition hover:text-fg sm:inline"
        >
          {t.navContact}
        </a>
        <Link
          href={langHref ?? homePath(next)}
          className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold tracking-wide transition hover:border-cyan hover:text-cyan"
        >
          {t.langLabel}
        </Link>
      </nav>
    </header>
  );
}

export function SiteFooter({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <footer className="border-t border-line px-6 py-10 text-sm text-muted md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {t.footerCopy}
        </p>
        <div className="flex flex-wrap gap-5">
          <Link href={privacyPath(locale)} className="hover:text-fg">
            {t.navPrivacy}
          </Link>
          <Link href={homePath(otherLocale(locale))} className="hover:text-fg">
            {t.langLabel}
          </Link>
          <a href="mailto:opolo021@gmail.com" className="hover:text-fg">
            opolo021@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import {
  homePath,
  otherLocale,
  privacyPath,
  type Dictionary,
  type Locale,
} from "@/lib/i18n";

export function PrivacyPage({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <main className="min-h-screen px-6 py-16 md:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-4">
          <Link
            href={homePath(locale)}
            className="font-[family-name:var(--font-orbitron)] text-xs font-bold tracking-[0.25em] text-cyan"
          >
            ← POLA RUSH
          </Link>
          <Link
            href={privacyPath(otherLocale(locale))}
            className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold tracking-wide text-muted transition hover:border-cyan hover:text-cyan"
          >
            {t.langLabel}
          </Link>
        </div>

        <h1 className="mt-8 font-[family-name:var(--font-orbitron)] text-3xl font-bold tracking-wide md:text-4xl">
          {t.privacyTitle}
        </h1>
        <p className="mt-4 text-sm text-muted">
          {t.privacyEffective}
          <br />
          {t.privacyOperator}
          <br />
          Contact:{" "}
          <a className="text-cyan hover:underline" href="mailto:opolo021@gmail.com">
            opolo021@gmail.com
          </a>
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-fg/90">
          <p>{t.privacyIntro}</p>

          {t.privacySections.map((section) => (
            <section key={section.title}>
              <h2 className="font-[family-name:var(--font-orbitron)] text-lg font-bold tracking-wide">
                {section.title}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="mt-3 text-muted">
                  {p}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {section.after ? (
                <p className="mt-3 text-muted">{section.after}</p>
              ) : null}
              {section.links ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                  {section.links.map((l) => (
                    <li key={l.href}>
                      <a
                        className="text-cyan hover:underline"
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

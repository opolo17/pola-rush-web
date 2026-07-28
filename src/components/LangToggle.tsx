import Link from "next/link";
import { type Locale } from "@/lib/i18n";

export function LangToggle({
  locale,
  href,
}: {
  locale: Locale;
  href: string;
}) {
  const isKo = locale === "ko";

  return (
    <Link
      href={href}
      aria-label={isKo ? "Switch to English" : "Switch to Korean"}
      className="relative inline-flex h-8 w-[76px] shrink-0 items-center rounded-full border border-white/20 bg-[#0a0a14] p-0.5 transition hover:border-cyan/60"
    >
      <span
        className={`absolute top-0.5 h-7 w-9 rounded-full bg-cyan/20 shadow-[0_0_12px_rgba(0,255,255,0.35)] transition-transform duration-200 ease-out ${
          isKo ? "translate-x-[34px]" : "translate-x-0"
        }`}
        aria-hidden
      />
      <span
        className={`relative z-10 flex w-9 items-center justify-center font-[family-name:var(--font-orbitron)] text-[10px] font-bold tracking-wide transition-colors ${
          !isKo ? "text-cyan" : "text-muted"
        }`}
      >
        EN
      </span>
      <span
        className={`relative z-10 flex w-9 items-center justify-center font-[family-name:var(--font-orbitron)] text-[10px] font-bold tracking-wide transition-colors ${
          isKo ? "text-cyan" : "text-muted"
        }`}
      >
        KO
      </span>
    </Link>
  );
}

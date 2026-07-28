import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — POLA RUSH",
  description: "Privacy Policy for the POLA RUSH mobile game by Opolo.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen px-6 py-16 md:px-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="font-[family-name:var(--font-orbitron)] text-xs font-bold tracking-[0.25em] text-cyan"
        >
          ← POLA RUSH
        </Link>

        <h1 className="mt-8 font-[family-name:var(--font-orbitron)] text-3xl font-bold tracking-wide md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-muted">
          Effective date: July 29, 2026
          <br />
          Operator: Kyunghun Han (한경훈) / Opolo
          <br />
          Contact:{" "}
          <a className="text-cyan hover:underline" href="mailto:opolo021@gmail.com">
            opolo021@gmail.com
          </a>
        </p>

        <div className="prose-privacy mt-10 space-y-8 text-[15px] leading-relaxed text-fg/90">
          <p>
            This Privacy Policy explains how the mobile game{" "}
            <strong>POLA RUSH</strong> (“the App”), developed by Kyunghun Han
            (한경훈) / Opolo, handles information.
          </p>

          <section>
            <h2 className="font-[family-name:var(--font-orbitron)] text-lg font-bold tracking-wide">
              1. Information We Process
            </h2>
            <p className="mt-3 text-muted">
              The App does not require an account and does not ask for your
              name, phone number, or email by default.
            </p>
            <p className="mt-3 text-muted">
              The following information may be processed automatically to
              operate the App and show ads:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              <li>
                <strong className="text-fg">Device &amp; app info</strong> —
                device model, OS version, app version (stability / diagnostics)
              </li>
              <li>
                <strong className="text-fg">Advertising ID</strong> — such as
                AAID (personalized / measured ads via AdMob)
              </li>
              <li>
                <strong className="text-fg">Usage events</strong> — ad views /
                reward-related events and approximate analytics
              </li>
              <li>
                <strong className="text-fg">Local save data</strong> — gems,
                skins, settings, high score (stored on device)
              </li>
            </ul>
            <p className="mt-3 text-muted">
              Game progress (gems, owned skins, settings, etc.) is stored{" "}
              <strong className="text-fg">locally on your device</strong>.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-orbitron)] text-lg font-bold tracking-wide">
              2. Advertising (Google AdMob)
            </h2>
            <p className="mt-3 text-muted">
              The App uses Google AdMob rewarded ads. Google may process
              advertising identifiers and device-related information to provide
              ads.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              <li>
                <a
                  className="text-cyan hover:underline"
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noreferrer"
                >
                  Google Privacy Policy
                </a>
              </li>
              <li>
                <a
                  className="text-cyan hover:underline"
                  href="https://support.google.com/admob/"
                  target="_blank"
                  rel="noreferrer"
                >
                  AdMob Help
                </a>
              </li>
            </ul>
            <p className="mt-3 text-muted">
              You can limit ad personalization or reset your advertising ID in
              your device settings (menus vary by Android version).
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-orbitron)] text-lg font-bold tracking-wide">
              3. Sharing
            </h2>
            <p className="mt-3 text-muted">
              Opolo (Kyunghun Han) does not sell your personal information.
              Advertising and measurement processing is handled under the
              policies of providers such as Google.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-orbitron)] text-lg font-bold tracking-wide">
              4. Children
            </h2>
            <p className="mt-3 text-muted">
              The App is not directed to children under 13. We do not knowingly
              collect personal information from children under 13.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-orbitron)] text-lg font-bold tracking-wide">
              5. Retention
            </h2>
            <p className="mt-3 text-muted">
              Local device data is typically removed when you uninstall the App.
              Ad and measurement data is retained according to Google and other
              third-party policies.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-orbitron)] text-lg font-bold tracking-wide">
              6. Your Choices
            </h2>
            <p className="mt-3 text-muted">
              You can control some processing through device settings, resetting
              your advertising ID, or uninstalling the App. For questions,
              contact{" "}
              <a
                className="text-cyan hover:underline"
                href="mailto:opolo021@gmail.com"
              >
                opolo021@gmail.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-orbitron)] text-lg font-bold tracking-wide">
              7. Changes
            </h2>
            <p className="mt-3 text-muted">
              If this policy changes, we will update this page and the effective
              date.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-orbitron)] text-lg font-bold tracking-wide">
              8. Contact
            </h2>
            <p className="mt-3 text-muted">
              Kyunghun Han (한경훈) / Opolo · POLA RUSH
              <br />
              Email:{" "}
              <a
                className="text-cyan hover:underline"
                href="mailto:opolo021@gmail.com"
              >
                opolo021@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

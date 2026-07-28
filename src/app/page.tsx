import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "Magnetic Control",
    body: "Switch N & S on the fly to harness attraction and repulsion.",
  },
  {
    title: "Neon Visuals",
    body: "Rush through a cyberpunk grid with cinematic glow.",
  },
  {
    title: "Garage Skins",
    body: "Unlock neon ball skins and customize your look.",
  },
  {
    title: "Easy. Addictive.",
    body: "Simple controls — easy to pick up, hard to master.",
  },
];

export default function HomePage() {
  return (
    <main>
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 md:px-10">
        <Link
          href="/"
          className="font-[family-name:var(--font-orbitron)] text-sm font-bold tracking-[0.25em] text-cyan"
        >
          POLA RUSH
        </Link>
        <nav className="flex items-center gap-5 text-sm text-muted">
          <a href="#features" className="transition hover:text-fg">
            Features
          </a>
          <Link href="/privacy" className="transition hover:text-fg">
            Privacy
          </Link>
          <a
            href="mailto:opolo021@gmail.com"
            className="transition hover:text-fg"
          >
            Contact
          </a>
        </nav>
      </header>

      {/* Hero — one composition */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <div className="neon-grid absolute inset-0 opacity-70" />
        <div
          className="glow-orb pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-red/30 blur-[100px]"
          aria-hidden
        />
        <div
          className="glow-orb pointer-events-none absolute -right-16 bottom-20 h-80 w-80 rounded-full bg-cyan/25 blur-[110px]"
          style={{ animationDelay: "1.2s" }}
          aria-hidden
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 px-6 pb-16 pt-28 md:grid-cols-[1.05fr_0.95fr] md:items-center md:px-10 md:pt-20">
          <div>
            <p className="anim-fade-up mb-4 font-[family-name:var(--font-orbitron)] text-xs font-semibold tracking-[0.35em] text-muted">
              BY OPOLO
            </p>
            <h1 className="anim-fade-up font-[family-name:var(--font-orbitron)] text-5xl font-extrabold italic leading-[0.95] tracking-tight md:text-7xl">
              <span className="text-red drop-shadow-[0_0_24px_rgba(255,0,68,0.55)]">
                POLA
              </span>{" "}
              <span className="text-cyan drop-shadow-[0_0_24px_rgba(0,255,255,0.45)]">
                RUSH
              </span>
            </h1>
            <p className="anim-fade-up-delay mt-6 max-w-md text-lg text-muted md:text-xl">
              Attract or Repel? Master N &amp; S polarities in a high-speed neon
              arcade.
            </p>
            <div className="anim-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#play"
                className="inline-flex h-12 items-center justify-center rounded-full border border-cyan/70 bg-cyan/10 px-7 font-[family-name:var(--font-orbitron)] text-sm font-bold tracking-[0.18em] text-cyan shadow-[0_0_28px_rgba(0,255,255,0.25)] transition hover:bg-cyan/20"
              >
                INITIATE RUSH
              </a>
              <span className="text-sm text-muted">
                Coming soon on Google Play
              </span>
            </div>
          </div>

          <div className="anim-fade-up-delay relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-red/20 via-transparent to-cyan/20 blur-2xl" />
            <Image
              src="/feature.png"
              alt="POLA RUSH feature art"
              width={1024}
              height={500}
              priority
              className="relative w-full rounded-2xl border border-white/10 shadow-[0_0_60px_rgba(0,255,255,0.12)]"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-line px-6 py-20 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-[family-name:var(--font-orbitron)] text-2xl font-bold tracking-wide md:text-3xl">
            Attract or Repel
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Instantly switch between North and South. Dodge incoming obstacles,
            collect gems, and push your limits. Your reflexes decide the high
            score.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-red/30 bg-red/5 p-6">
              <p className="font-[family-name:var(--font-orbitron)] text-4xl font-bold text-red">
                N
              </p>
              <p className="mt-2 text-sm text-muted">
                Flip polarity in a blink. Same pole crashes — opposite passes.
              </p>
            </div>
            <div className="rounded-2xl border border-cyan/30 bg-cyan/5 p-6">
              <p className="font-[family-name:var(--font-orbitron)] text-4xl font-bold text-cyan">
                S
              </p>
              <p className="mt-2 text-sm text-muted">
                Stay sharp as speed ramps up on the neon grid.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-line px-6 py-20 md:px-10"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="font-[family-name:var(--font-orbitron)] text-2xl font-bold tracking-wide md:text-3xl">
            Game Features
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f.title} className="border-l border-cyan/40 pl-5">
                <h3 className="font-[family-name:var(--font-orbitron)] text-sm font-bold tracking-[0.12em] text-fg">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {f.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section
        id="play"
        className="border-t border-line px-6 py-20 md:px-10"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-orbitron)] text-2xl font-bold md:text-3xl">
              Get ready to hit the grid
            </h2>
            <p className="mt-3 text-muted">
              Google Play listing coming soon. Privacy policy is live now for
              store review.
            </p>
          </div>
          <Link
            href="/privacy"
            className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-sm font-semibold tracking-wide transition hover:border-cyan hover:text-cyan"
          >
            Read Privacy Policy
          </Link>
        </div>
      </section>

      <footer className="border-t border-line px-6 py-10 text-sm text-muted md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Kyunghun Han (Opolo) · POLA RUSH
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-fg">
              Privacy Policy
            </Link>
            <a href="mailto:opolo021@gmail.com" className="hover:text-fg">
              opolo021@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

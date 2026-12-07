import { jobs, metrics, profile } from '../data'

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
      <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-panel px-3.5 py-1.5 font-mono text-xs text-dim">
        <span className="live-dot size-2 rounded-full bg-signal" aria-hidden="true" />
        {profile.status} · {profile.location}
      </p>

      <h1 className="mt-7 text-5xl leading-[1.02] font-bold tracking-tight sm:text-7xl lg:text-8xl">
        Amit Singh <span className="text-signal">Tomar</span>
      </h1>

      <p className="mt-6 max-w-2xl text-xl leading-snug font-medium sm:text-2xl">{profile.tagline}</p>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-dim sm:text-lg">{profile.summary}</p>

      <div className="mt-9 flex flex-wrap gap-3 font-mono text-sm">
        <a
          href="#projects"
          className="rounded bg-signal px-5 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5"
        >
          View projects
        </a>
        <a
          href="#contact"
          className="rounded border border-line px-5 py-3 transition-colors hover:border-signal hover:text-signal"
        >
          Get in touch
        </a>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.key} className="flex flex-col rounded-lg border border-line bg-panel p-4 sm:p-5">
            <dt>
              <span className="block font-mono text-[11px] break-all text-signal sm:text-xs">{m.key}</span>
              <span className="mt-1 block text-sm text-dim">{m.note}</span>
            </dt>
            <dd className="order-first mb-3 font-mono text-3xl font-semibold tracking-tight sm:text-4xl">{m.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 overflow-hidden rounded-lg border border-line bg-panel">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="ml-3 font-mono text-xs text-faint">career.log</span>
        </div>
        <div className="overflow-x-auto p-4 font-mono text-sm leading-7 sm:p-5">
          <p className="print whitespace-nowrap text-dim">
            <span className="text-signal">$</span> git log --career --oneline
          </p>
          <ol>
            {jobs.map((j, i) => (
              <li
                key={j.company}
                className="print grid grid-cols-[1.2rem_5.5rem_1fr] whitespace-nowrap sm:grid-cols-[1.2rem_6rem_14rem_1fr]"
                style={{ animationDelay: `${0.35 + i * 0.25}s` }}
              >
                <span className="text-amber" aria-hidden="true">
                  *
                </span>
                <span className="text-faint">{j.short}</span>
                <span>{j.company}</span>
                <span className="col-start-3 text-dim sm:col-start-auto">{j.role}</span>
              </li>
            ))}
          </ol>
          <p className="print" style={{ animationDelay: '1.2s' }}>
            <span className="text-signal">$</span> <span className="cursor" aria-hidden="true" />
          </p>
        </div>
      </div>
    </section>
  )
}

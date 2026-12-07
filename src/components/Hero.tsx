import { ArrowRight, Download, Mail } from 'lucide-react'
import { jobs, metrics, profile, stack } from '../data'
import { ExternalLink, GithubIcon, LinkedinIcon, Reveal } from './ui'

export function Hero() {
  const current = jobs[0]

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-32 pb-14 sm:px-8 sm:pt-40 lg:pt-44">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-muted">
            <span className="relative flex size-2">
              <span className="ping absolute inline-flex size-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {profile.status} · {profile.location}
          </p>

          <p className="mt-7 text-lg text-muted">
            Hi, I'm <span className="font-medium text-fg">{profile.name}</span>
          </p>
          <h1 className="mt-2 text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            I build backends that <span className="grad-text">scale</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.summary}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary">
              See my work <ArrowRight size={18} />
            </a>
            <a href={profile.resume} download className="btn-ghost">
              <Download size={18} /> Resume
            </a>
          </div>

          <ul className="mt-8 flex items-center gap-2" aria-label="Find me online">
            {[
              { href: profile.github, label: 'GitHub', icon: <GithubIcon className="size-[18px]" /> },
              { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon className="size-[18px]" /> },
              { href: `mailto:${profile.email}`, label: 'Email', icon: <Mail size={18} /> },
            ].map((s) => (
              <li key={s.label}>
                <ExternalLink
                  href={s.href}
                  label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-white/10 text-muted transition-colors hover:border-white/30 hover:text-fg"
                >
                  {s.icon}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid grid-cols-2 gap-3">
          <Reveal className="card grad-border col-span-2 flex items-center gap-4 p-5" delay={100}>
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-violet-500 to-cyan-400 font-display text-lg font-bold text-white">
              {current.company[0]}
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wider text-faint uppercase">Currently</p>
              <p className="mt-0.5 font-medium">
                {current.role} at {current.company}
              </p>
              <p className="text-sm text-muted">
                Since {current.period.split(' – ')[0]} · {current.place}
              </p>
            </div>
          </Reveal>

          {metrics.map((m, i) => (
            <Reveal key={m.label} className="card p-5 sm:p-6" delay={180 + i * 80}>
              <p className="grad-text font-display text-4xl font-semibold tracking-tight sm:text-5xl">{m.value}</p>
              <p className="mt-2 text-sm text-muted">{m.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Endless strip of technologies. Decorative: the Skills section lists them properly. */
export function Marquee() {
  const items = [...new Set(stack.flatMap((g) => g.items))]

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-white/[0.06] py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
    >
      <div className="marquee flex w-max">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 font-display text-lg whitespace-nowrap text-muted">
            {t}
            <span className="size-1.5 rounded-full bg-linear-to-r from-violet-400 to-cyan-300" />
          </span>
        ))}
      </div>
    </div>
  )
}

import { ArrowDownRight, Download, Mail } from 'lucide-react'
import { jobs, metrics, profile, stack } from '../data'
import { ExternalLink, GithubIcon, LinkedinIcon, Reveal, Starburst } from './ui'

const metricColors = ['bg-yellow', 'bg-pink', 'bg-blue', 'bg-green']

export function Hero() {
  const [current, ...earlier] = jobs

  return (
    <section id="top" className="relative isolate">
      <div aria-hidden="true" className="grid-paper absolute inset-0 -z-10" />

      <div className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <p className="inline-flex -rotate-2 items-center gap-2 rounded-lg border-3 border-ink bg-green px-3 py-1.5 font-mono text-xs font-bold tracking-wide uppercase shadow-[3px_3px_0_var(--color-ink)]">
              <span className="blink size-2.5 rounded-full bg-night" />
              {profile.status} · {profile.location}
            </p>

            <p className="mt-8 font-mono text-base font-bold sm:text-lg">Hi, I'm {profile.name} —</p>
            <h1 className="mt-3 text-[3.1rem] leading-[0.95] font-extrabold tracking-tight sm:text-7xl lg:text-[5.25rem]">
              I build backends that <span className="marker">don't fall over.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-soft">{profile.summary}</p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#projects" className="nb-btn bg-night text-day">
                See my work <ArrowDownRight size={20} strokeWidth={2.75} />
              </a>
              <a href={profile.resume} download className="nb-btn bg-paper">
                <Download size={20} strokeWidth={2.75} /> Download resume
              </a>
            </div>

            <ul className="mt-8 flex items-center gap-3" aria-label="Find me online">
              {[
                { href: profile.github, label: 'GitHub', icon: <GithubIcon className="size-5" />, bg: 'bg-paper' },
                { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon className="size-5" />, bg: 'bg-blue' },
                { href: `mailto:${profile.email}`, label: 'Email', icon: <Mail size={20} strokeWidth={2.5} />, bg: 'bg-yellow' },
              ].map((s) => (
                <li key={s.label}>
                  <ExternalLink href={s.href} label={s.label} className={`nb-btn size-12 p-0 ${s.bg}`}>
                    {s.icon}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="relative mx-auto w-full max-w-md lg:col-span-5 lg:rotate-2" delay={120}>
            <div className="nb-card overflow-hidden">
              <div className="flex items-center justify-between border-b-3 border-ink bg-blue px-5 py-2.5 font-mono text-xs font-bold tracking-wider uppercase">
                <span>Developer card</span>
                <span>Since 2020</span>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <span className="grid size-20 shrink-0 place-items-center rounded-xl border-3 border-ink bg-yellow font-display text-3xl font-extrabold">
                    AT
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-2xl leading-tight font-extrabold">{profile.name}</p>
                    <p className="mt-1 font-mono text-sm">{profile.role}</p>
                  </div>
                </div>

                <dl className="mt-6 divide-y-2 divide-dashed divide-ink/25 border-y-2 border-dashed border-ink/25 text-sm">
                  {[
                    ['Now', `${current.company} · ${current.place}`],
                    ['Before', earlier.map((j) => (j.company === 'Tata Consultancy Services' ? 'TCS' : j.company)).join(' · ')],
                    ['Based in', profile.location],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-2.5">
                      <dt className="font-mono font-bold uppercase">{k}</dt>
                      <dd className="text-right">{v}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Core stack">
                  {['Go', 'Node.js', 'Kafka', 'AWS', 'Kubernetes', 'AI agents'].map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Starburst className="absolute -right-3 -bottom-10 size-24 text-base sm:-right-7 sm:size-28 sm:text-lg" spin>
              5+
              <br />
              YRS
            </Starburst>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:mt-20 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <li key={m.label} className="flex">
              <Reveal className={`nb-card w-full p-5 sm:p-6 ${metricColors[i % metricColors.length]}`} delay={i * 80}>
                <p className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">{m.value}</p>
                <p className="mt-2 font-mono text-xs leading-snug font-bold uppercase sm:text-sm">{m.label}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Two tilted ticker bands. Decorative: the Skills section lists everything properly. */
export function Marquee() {
  const tech = [...new Set(stack.flatMap((g) => g.items))]
  const words = [profile.status, 'Backend', 'Real-time systems', 'Event streaming', 'AI agents', 'APIs that last']

  return (
    <div aria-hidden="true" className="relative py-12 sm:py-14">
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.5deg] overflow-hidden border-y-3 border-ink bg-pink py-2.5">
        <div className="marquee marquee-reverse flex w-max">
          {[...words, ...words, ...words, ...words].map((t, i) => (
            <span key={i} className="flex items-center gap-6 pr-6 font-mono text-sm font-bold whitespace-nowrap uppercase">
              {t} <span>✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="relative mx-[-5%] -rotate-2 overflow-hidden border-y-3 border-ink bg-night py-3.5">
        <div className="marquee flex w-max">
          {[...tech, ...tech].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-6 pr-6 font-display text-2xl font-extrabold whitespace-nowrap text-yellow uppercase sm:text-3xl"
            >
              {t} <span className="text-pink">✱</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { about, jobs, profile, projects, stack } from '../data'
import { Chip, ExternalLink, Reveal, Section } from './ui'

export function About() {
  return (
    <Section id="about" command="whoami" title="Backend first, with a growing AI habit.">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed text-dim">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>

        <Reveal className="space-y-8">
          <div>
            <h3 className="font-mono text-xs tracking-widest text-faint uppercase">What I do</h3>
            <ul className="mt-4 space-y-2.5">
              {about.focus.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="font-mono text-signal" aria-hidden="true">
                    →
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs tracking-widest text-faint uppercase">Education</h3>
            <p className="mt-4">{about.education.degree}</p>
            <p className="mt-1 text-dim">
              {about.education.school} · {about.education.years}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" command="cat experience.log" title="Where I've worked.">
      <ol className="space-y-4">
        {jobs.map((job) => (
          <li key={job.company}>
            <Reveal>
              <article className="grid gap-4 rounded-lg border border-line bg-panel p-5 sm:p-7 lg:grid-cols-[13rem_1fr] lg:gap-8">
                <div className="font-mono text-sm">
                  <p className="text-amber">{job.period}</p>
                  <p className="mt-1 text-faint">{job.place}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">
                    {job.role} <span className="text-signal">@ {job.company}</span>
                  </h3>
                  <ul className="mt-4 space-y-2.5 leading-relaxed text-dim">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="font-mono text-signal" aria-hidden="true">
                          +
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {job.tech.map((t) => (
                      <li key={t} className="flex">
                        <Chip>{t}</Chip>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Stack() {
  return (
    <Section id="stack" command="ls stack/" title="Tools I reach for.">
      <Reveal>
        <dl className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel">
          {stack.map((group) => (
            <div key={group.dir} className="grid gap-3 p-5 sm:grid-cols-[11rem_1fr] sm:items-center sm:px-7">
              <dt className="font-mono text-sm text-signal">{group.dir}/</dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" command="ls -t projects/" title="Things I've built on my own time.">
      <ul className="grid gap-4 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.name} className="flex">
            <Reveal className="flex w-full">
              <article className="group flex w-full flex-col rounded-lg border border-line bg-panel transition-colors hover:border-signal/60">
                <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 font-mono text-xs">
                  <span className="truncate text-dim">~/projects/{p.name}</span>
                  <span className="shrink-0 text-faint">{p.date}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-dim">{p.blurb}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-dim">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5">
                        <span className="font-mono text-signal" aria-hidden="true">
                          +
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {p.tags.map((t) => (
                      <li key={t} className="flex">
                        <Chip>{t}</Chip>
                      </li>
                    ))}
                  </ul>
                  <ExternalLink
                    href={p.link.href}
                    className="mt-6 inline-flex items-center gap-2 self-start pt-1 font-mono text-sm text-signal underline-offset-4 hover:underline lg:mt-auto lg:pt-6"
                  >
                    {p.link.label} <span aria-hidden="true">↗</span>
                  </ExternalLink>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <Section id="contact" command="ping amit" title="Let's talk.">
      <Reveal>
        <p className="max-w-2xl text-lg leading-relaxed text-dim">
          I'm open to new roles, collaborations and hard backend problems. Email is the fastest way to reach me.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={`mailto:${profile.email}`}
            className="font-mono text-xl font-medium break-all text-signal underline-offset-8 hover:underline sm:text-3xl"
          >
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="rounded border border-line px-3 py-1.5 font-mono text-xs text-dim transition-colors hover:border-signal hover:text-signal"
          >
            <span aria-live="polite">{copied ? 'copied' : 'copy'}</span>
          </button>
        </div>

        <ul className="mt-10 flex flex-wrap gap-3 font-mono text-sm">
          {[
            { label: 'LinkedIn', href: profile.linkedin },
            { label: 'GitHub', href: profile.github },
            { label: 'Resume (PDF)', href: profile.resume },
          ].map((l) => (
            <li key={l.label}>
              <ExternalLink
                href={l.href}
                className="inline-flex items-center gap-2 rounded border border-line px-4 py-2.5 transition-colors hover:border-signal hover:text-signal"
              >
                {l.label} <span aria-hidden="true">↗</span>
              </ExternalLink>
            </li>
          ))}
          <li>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded border border-line px-4 py-2.5 transition-colors hover:border-signal hover:text-signal"
            >
              Download resume <span aria-hidden="true">↓</span>
            </a>
          </li>
        </ul>
      </Reveal>
    </Section>
  )
}

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-8 font-mono text-xs text-faint sm:px-8">
        <p>
          © {year} {profile.name}
        </p>
        <p>
          <span className="text-signal">●</span> exit 0
        </p>
      </div>
    </footer>
  )
}

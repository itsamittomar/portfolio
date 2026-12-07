import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Cloud,
  CodeXml,
  Copy,
  Database,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  Zap,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { about, jobs, profile, projects, stack, type Job } from '../data'
import { ProjectArt } from './ProjectArt'
import { ExternalLink, GithubIcon, LinkedinIcon, Reveal, Section } from './ui'

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="Backend first, with a growing AI habit.">
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="card p-7 sm:p-9 lg:col-span-2 lg:row-span-2">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-8 inline-flex items-center gap-2 text-sm text-faint">
            <MapPin size={16} /> Based in {profile.location}
          </p>
        </Reveal>

        <Reveal className="card p-7" delay={100}>
          <h3 className="text-lg font-semibold">What I do</h3>
          <ul className="mt-4 space-y-3">
            {about.focus.map((f) => (
              <li key={f} className="flex gap-3 text-muted">
                <Check size={18} className="mt-0.5 shrink-0 text-violet-300" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="card p-7" delay={180}>
          <span className="grid size-10 place-items-center rounded-xl bg-white/[0.06] text-cyan-300">
            <GraduationCap size={20} />
          </span>
          <h3 className="mt-4 text-lg font-semibold">{about.education.degree}</h3>
          <p className="mt-1 text-muted">
            {about.education.school} · {about.education.years}
          </p>
        </Reveal>
      </div>
    </Section>
  )
}

function initials(company: string) {
  return company
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 3)
}

function JobCard({ job, index }: { job: Job; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const limit = 4
  const shown = expanded ? job.bullets : job.bullets.slice(0, limit)

  return (
    <li className="relative pl-16 sm:pl-20">
      <span className="absolute top-0 left-0 grid size-11 place-items-center rounded-2xl border border-white/10 bg-bg font-display text-sm font-bold sm:size-13">
        <span className="grad-text">{initials(job.company)}</span>
      </span>
      <Reveal className={`card p-6 sm:p-8 ${index === 0 ? 'grad-border' : ''}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold sm:text-2xl">{job.role}</h3>
            <p className="mt-1 text-violet-300">
              {job.company} <span className="text-faint">· {job.place}</span>
            </p>
          </div>
          <span className="pill">{job.period}</span>
        </div>

        <ul className="mt-6 space-y-3">
          {shown.map((b) => (
            <li key={b} className="flex gap-3 leading-relaxed text-muted">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-linear-to-r from-violet-400 to-cyan-300" />
              {b}
            </li>
          ))}
        </ul>

        {job.bullets.length > limit && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 hover:text-violet-200"
          >
            {expanded ? 'Show less' : `Show ${job.bullets.length - limit} more`}
            <ChevronDown size={16} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>
        )}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {job.tech.map((t) => (
            <li key={t} className="pill">
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </li>
  )
}

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked."
      intro="Five years across business messaging, fintech lending and banking."
    >
      <ol className="relative mx-auto max-w-4xl space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[1.375rem] before:w-px before:bg-linear-to-b before:from-violet-500 before:via-indigo-500/40 before:to-transparent sm:before:left-[1.625rem]">
        {jobs.map((job, i) => (
          <JobCard key={job.company} job={job} index={i} />
        ))}
      </ol>
    </Section>
  )
}

const skillIcons: Record<string, ReactNode> = {
  Languages: <CodeXml size={20} />,
  Databases: <Database size={20} />,
  'Cloud and DevOps': <Cloud size={20} />,
  'Messaging and APIs': <Zap size={20} />,
  'AI and GenAI': <Sparkles size={20} />,
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools I reach for.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((group, i) => {
          const last = i === stack.length - 1
          return (
            <Reveal
              key={group.label}
              delay={i * 70}
              className={`card p-6 sm:p-7 ${last ? 'grad-border sm:col-span-2' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-violet-500/25 to-cyan-400/15 text-violet-200">
                  {skillIcons[group.label]}
                </span>
                <h3 className="text-lg font-semibold">{group.label}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-fg/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built on my own time.">
      <ul className="grid gap-5 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.name} className="flex">
            <Reveal className="flex w-full" delay={i * 90}>
              <article className="card group flex w-full flex-col transition duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:shadow-2xl hover:shadow-violet-900/30">
                <ProjectArt name={p.name} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-2xl font-semibold">{p.title}</h3>
                    <span className="shrink-0 text-sm whitespace-nowrap text-faint">{p.date}</span>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">{p.blurb}</p>
                  <ul className="mt-5 space-y-2">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5 text-sm text-muted">
                        <Check size={16} className="mt-0.5 shrink-0 text-cyan-300" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {p.tags.map((t) => (
                      <li key={t} className="pill">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <ExternalLink
                      href={p.link.href}
                      className="inline-flex items-center gap-2 font-medium text-fg transition-colors hover:text-violet-300"
                    >
                      {p.link.label === 'Source' && <GithubIcon className="size-4" />}
                      {p.link.label}
                      <ArrowUpRight size={18} />
                    </ExternalLink>
                  </div>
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
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="card grad-border relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-32 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[110px]"
          />
          <div className="relative">
            <p className="grad-text text-sm font-semibold tracking-[0.18em] uppercase">Contact</p>
            <h2 id="contact-title" className="mx-auto mt-3 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Let's build something <span className="grad-text">reliable</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
              I'm open to new roles, collaborations and hard backend problems. Email is the fastest way to reach me.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Mail size={18} /> {profile.email}
              </a>
              <button type="button" onClick={copyEmail} className="btn-ghost">
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
              </button>
            </div>

            <ul className="mt-8 flex items-center justify-center gap-6 text-muted">
              <li>
                <ExternalLink href={profile.linkedin} className="inline-flex items-center gap-2 hover:text-fg">
                  <LinkedinIcon className="size-4" /> LinkedIn
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={profile.github} className="inline-flex items-center gap-2 hover:text-fg">
                  <GithubIcon className="size-4" /> GitHub
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={profile.resume} className="inline-flex items-center gap-2 hover:text-fg">
                  Resume <ArrowUpRight size={16} />
                </ExternalLink>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-faint sm:px-8">
        <p>
          © {year} {profile.name}
        </p>
        <a href="#top" className="hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

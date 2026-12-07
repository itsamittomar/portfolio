import {
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  Cloud,
  CodeXml,
  Copy,
  Database,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { about, jobs, profile, projects, stack, type Highlight, type Job } from '../data'
import { ProjectArt } from './ProjectArt'
import { ExternalLink, GithubIcon, LinkedinIcon, Reveal, Section, Starburst } from './ui'

/** Small outlined tick box used in lists. */
function Tick({ className = 'bg-paper' }: { className?: string }) {
  return (
    <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border-2 border-ink ${className}`}>
      <Check size={14} strokeWidth={3.5} />
    </span>
  )
}

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          Backend first, with a growing <span className="marker">AI habit</span>.
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="nb-card p-7 sm:p-9 lg:col-span-7 lg:row-span-2">
          <div className="space-y-5 text-lg leading-relaxed">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="chip mt-8 gap-2 bg-yellow py-1.5 text-sm">
            <MapPin size={16} strokeWidth={2.5} /> Based in {profile.location}
          </p>
        </Reveal>

        <Reveal className="nb-card bg-pink p-7 lg:col-span-5" delay={100}>
          <h3 className="text-2xl font-extrabold">What I do</h3>
          <ul className="mt-5 space-y-3">
            {about.focus.map((f) => (
              <li key={f} className="flex gap-3 font-medium">
                <Tick />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="nb-card bg-blue p-7 lg:col-span-5" delay={180}>
          <span className="grid size-12 place-items-center rounded-lg border-3 border-ink bg-paper">
            <GraduationCap size={24} strokeWidth={2.25} />
          </span>
          <h3 className="mt-5 text-2xl leading-tight font-extrabold">{about.education.degree}</h3>
          <p className="mt-2 font-mono text-sm font-bold">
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

const jobColors = ['bg-yellow', 'bg-lilac', 'bg-green']

const highlightStyle: Record<Highlight['kind'], { bg: string; icon: ReactNode }> = {
  ai: { bg: 'bg-pink', icon: <Bot size={22} strokeWidth={2.5} /> },
  automation: { bg: 'bg-blue', icon: <Workflow size={22} strokeWidth={2.5} /> },
}

/** Company products I worked on, shown as tiles inside a job card. */
function Highlights({ company, items }: { company: string; items: Highlight[] }) {
  return (
    <div className="mt-8">
      <p className="font-mono text-xs font-bold tracking-wider uppercase">Featured at {company}</p>
      <ul className="mt-3 grid gap-5 md:grid-cols-2">
        {items.map((h) => (
          <li
            key={h.title}
            className={`flex flex-col rounded-xl border-3 border-ink p-5 shadow-[4px_4px_0_var(--color-ink)] ${highlightStyle[h.kind].bg}`}
          >
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border-2 border-ink bg-paper">
                {highlightStyle[h.kind].icon}
              </span>
              <h4 className="font-display text-xl leading-tight font-extrabold">{h.title}</h4>
            </div>
            <p className="mt-3 text-sm leading-relaxed">{h.blurb}</p>
            <p className="mt-4 rounded-lg border-2 border-ink bg-paper p-3 text-sm leading-relaxed">
              <span className="font-mono font-bold uppercase">My part:</span> {h.mine}
            </p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-4">
              {h.links.map((l) => (
                <li key={l.href}>
                  <ExternalLink href={l.href} className="nb-btn bg-paper px-3 py-1.5 text-sm">
                    {l.label} <ArrowUpRight size={16} strokeWidth={2.75} />
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}

function JobCard({ job, index }: { job: Job; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const limit = 4
  const shown = expanded ? job.bullets : job.bullets.slice(0, limit)

  return (
    <li>
      <Reveal className="nb-card overflow-hidden">
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border-b-3 border-ink px-6 py-5 sm:px-8 ${jobColors[index % jobColors.length]}`}
        >
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-xl border-3 border-ink bg-paper font-display text-lg font-extrabold">
              {initials(job.company)}
            </span>
            <div>
              <h3 className="text-2xl leading-tight font-extrabold sm:text-3xl">{job.role}</h3>
              <p className="mt-1 font-mono text-sm font-bold">
                {job.company} · {job.place}
              </p>
            </div>
          </div>
          <span className="rounded-lg border-3 border-ink bg-night px-3 py-1.5 font-mono text-xs font-bold whitespace-nowrap text-day uppercase">
            {job.period}
          </span>
        </div>

        <div className="px-6 py-6 sm:px-8 sm:py-7">
          <ul className="space-y-3">
            {shown.map((b) => (
              <li key={b} className="flex gap-3.5 leading-relaxed">
                <span className="mt-2 size-2.5 shrink-0 rotate-45 bg-ink" />
                {b}
              </li>
            ))}
          </ul>

          {job.bullets.length > limit && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="nb-btn mt-6 bg-yellow px-3.5 py-1.5 text-sm"
            >
              {expanded ? 'Show less' : `Show ${job.bullets.length - limit} more`}
              <ChevronDown size={18} strokeWidth={2.75} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
            </button>
          )}

          {job.highlights && <Highlights company={job.company} items={job.highlights} />}

          <ul className="mt-6 flex flex-wrap gap-2 border-t-2 border-dashed border-ink/25 pt-6" aria-label="Technologies">
            {job.tech.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </li>
  )
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Work"
      title="Where I've worked."
      intro="Five years across business messaging, fintech lending and banking."
    >
      <ol className="space-y-8">
        {jobs.map((job, i) => (
          <JobCard key={job.company} job={job} index={i} />
        ))}
      </ol>
    </Section>
  )
}

const skillIcons: Record<string, ReactNode> = {
  Languages: <CodeXml size={20} strokeWidth={2.5} />,
  Databases: <Database size={20} strokeWidth={2.5} />,
  'Cloud and DevOps': <Cloud size={20} strokeWidth={2.5} />,
  'Messaging and APIs': <Zap size={20} strokeWidth={2.5} />,
  'AI and GenAI': <Sparkles size={20} strokeWidth={2.5} />,
}
const skillColors = ['bg-yellow', 'bg-blue', 'bg-green', 'bg-orange', 'bg-pink']

export function Skills() {
  return (
    <Section id="skills" index="03" eyebrow="Skills" title="Tools I reach for.">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((group, i) => (
          <Reveal
            key={group.label}
            delay={i * 70}
            className={`nb-card overflow-hidden ${i === stack.length - 1 ? 'sm:col-span-2' : ''}`}
          >
            <div className={`flex items-center gap-3 border-b-3 border-ink px-5 py-3.5 ${skillColors[i % skillColors.length]}`}>
              <span className="grid size-9 place-items-center rounded-lg border-2 border-ink bg-paper">
                {skillIcons[group.label]}
              </span>
              <h3 className="text-xl font-extrabold">{group.label}</h3>
            </div>
            <ul className="flex flex-wrap gap-2 p-5">
              {group.items.map((item) => (
                <li key={item} className="chip px-3 py-1 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" index="04" eyebrow="Projects" title="Things I've built on my own time.">
      <ul className="grid gap-7 lg:grid-cols-3">
        {projects.map((p, i) => (
          <li key={p.name} className="flex">
            <Reveal className="nb-card flex w-full flex-col overflow-hidden" delay={i * 90}>
              <ProjectArt name={p.name} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-2xl leading-tight font-extrabold">{p.title}</h3>
                  <span className="chip shrink-0 bg-page whitespace-nowrap">{p.date}</span>
                </div>
                <p className="mt-3 leading-relaxed text-soft">{p.blurb}</p>
                <ul className="mt-5 space-y-2.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm font-medium">
                      <Tick className="bg-green" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <ExternalLink href={p.link.href} className="nb-btn w-full bg-night text-day">
                    {p.link.label === 'Source' && <GithubIcon className="size-5" />}
                    {p.link.label}
                    <ArrowUpRight size={20} strokeWidth={2.75} />
                  </ExternalLink>
                </div>
              </div>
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
    <section id="contact" aria-labelledby="contact-title" className="pt-16 pb-24 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="nb-card relative bg-yellow px-6 py-12 shadow-[10px_10px_0_var(--color-ink)] sm:px-12 sm:py-16">
          <p className="label">
            <span className="text-white/60">[05]</span> Contact
          </p>
          <h2
            id="contact-title"
            className="mt-6 max-w-4xl text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl lg:text-8xl"
          >
            Let's build something reliable.
          </h2>
          <p className="mt-6 max-w-xl text-lg">
            I'm open to new roles, collaborations and hard backend problems. Email is the fastest way to reach me.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href={`mailto:${profile.email}`} className="nb-btn bg-night text-day sm:text-lg">
              <Mail size={20} strokeWidth={2.5} />
              <span className="sm:hidden">Email me</span>
              <span className="hidden sm:inline">{profile.email}</span>
            </a>
            <button type="button" onClick={copyEmail} className="nb-btn bg-paper">
              {copied ? <Check size={20} strokeWidth={3} /> : <Copy size={20} strokeWidth={2.5} />}
              <span aria-live="polite">{copied ? 'Copied!' : 'Copy email'}</span>
            </button>
          </div>

          <ul className="mt-6 flex flex-wrap gap-3">
            <li>
              <ExternalLink href={profile.linkedin} className="nb-btn bg-blue px-3.5 py-2 text-sm">
                <LinkedinIcon className="size-4" /> LinkedIn
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={profile.github} className="nb-btn bg-paper px-3.5 py-2 text-sm">
                <GithubIcon className="size-4" /> GitHub
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={profile.resume} className="nb-btn bg-pink px-3.5 py-2 text-sm">
                <FileText size={16} strokeWidth={2.5} /> Resume
              </ExternalLink>
            </li>
          </ul>

          <Starburst
            className="absolute -top-12 right-4 size-28 text-xl sm:-top-14 sm:right-10 sm:size-36 sm:text-2xl"
            fill="var(--color-pink)"
            spin
          >
            SAY
            <br />
            HI!
          </Starburst>
        </Reveal>
      </div>
    </section>
  )
}

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t-3 border-ink bg-night text-day">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 font-mono text-sm sm:px-8">
        <p>
          © {year} {profile.name}
        </p>
        <a href="#top" className="font-bold hover:text-yellow">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

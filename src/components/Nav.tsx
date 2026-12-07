import { useState } from 'react'
import { profile } from '../data'

const links = [
  { href: '#about', label: 'about' },
  { href: '#experience', label: 'experience' },
  { href: '#stack', label: 'stack' },
  { href: '#projects', label: 'projects' },
  { href: '#contact', label: 'contact' },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ink/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="font-mono text-sm font-medium">
          <span className="text-signal">{profile.handle}@mumbai</span>
          <span className="text-dim">:~$</span>
        </a>

        <ul className="hidden items-center gap-7 font-mono text-sm text-dim md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-signal">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded border border-line px-3 py-1.5 text-fg transition-colors hover:border-signal hover:text-signal"
            >
              resume.pdf
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="rounded border border-line px-3 py-1.5 font-mono text-sm text-dim md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'close' : 'menu'}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-3 font-mono text-sm md:hidden">
          {[...links, { href: profile.resume, label: 'resume.pdf' }].map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block py-2.5 text-dim" onClick={() => setOpen(false)}>
                <span className="text-signal">→</span> {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

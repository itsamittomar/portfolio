import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../data'
import { currentTheme, setTheme, themes, type ThemeId } from '../theme'

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [theme, setThemeState] = useState<ThemeId>(currentTheme)
  const next = themes[(themes.findIndex((t) => t.id === theme) + 1) % themes.length]

  // Highlight the link for the section in the middle of the screen.
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b-3 border-ink bg-page">
      <nav aria-label="Main" className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Back to top">
          <span className="grid size-10 place-items-center rounded-lg border-3 border-ink bg-night font-display text-base font-extrabold text-yellow shadow-[3px_3px_0_var(--color-pink)]">
            AT
          </span>
          <span className="hidden font-display text-xl font-extrabold tracking-tight sm:inline">
            Amit<span className="text-pink [-webkit-text-stroke:1.5px_var(--color-ink)]">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`rounded-lg border-2 px-3 py-1.5 font-mono text-sm font-bold uppercase transition-colors ${
                  active === l.id ? 'border-ink bg-yellow' : 'border-transparent hover:border-ink hover:bg-paper'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(next.id, () => setThemeState(next.id))}
            aria-label={`Switch to ${next.label.toLowerCase()} design`}
            title={`Switch to ${next.label.toLowerCase()} design`}
            className="nb-btn h-11 min-w-11 bg-paper px-3 py-0 text-sm"
          >
            {next.id === 'dark' ? <Moon size={18} strokeWidth={2.75} /> : <Sun size={18} strokeWidth={2.75} />}
            <span className="hidden sm:inline">{next.label}</span>
          </button>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="nb-btn h-11 bg-pink px-4 py-0 text-sm">
            Resume
          </a>
          <button
            type="button"
            className="nb-btn size-11 bg-paper p-0 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} strokeWidth={2.75} /> : <Menu size={20} strokeWidth={2.75} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t-3 border-ink bg-yellow px-5 py-3 md:hidden">
          {links.map((l) => (
            <li key={l.id} className="border-b-2 border-ink/15 last:border-0">
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block py-3 font-display text-2xl font-extrabold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

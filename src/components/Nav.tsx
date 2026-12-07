import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../data'

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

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
    <header className="fixed inset-x-0 top-4 z-30 px-4">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-3xl items-center justify-between gap-2 rounded-full border border-white/10 bg-bg/70 p-1.5 pl-2 shadow-lg shadow-black/30 backdrop-blur-xl"
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Back to top">
          <span className="grid size-9 place-items-center rounded-full bg-linear-to-br from-violet-500 via-indigo-500 to-cyan-400 font-display text-sm font-bold text-white">
            AT
          </span>
          <span className="hidden font-display font-semibold sm:inline md:hidden lg:inline">Amit Tomar</span>
        </a>

        <ul className="hidden items-center md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                  active === l.id ? 'bg-white/10 text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-bg transition-opacity hover:opacity-85"
          >
            Resume
          </a>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full text-muted hover:bg-white/10 hover:text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="mx-auto mt-2 max-w-3xl rounded-3xl border border-white/10 bg-bg/90 p-2 backdrop-blur-xl md:hidden"
        >
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-lg hover:bg-white/5"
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

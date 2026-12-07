import { Hero, Marquee } from './components/Hero'
import { Nav } from './components/Nav'
import { About, Contact, Experience, Footer, Projects, Skills } from './components/Sections'

function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="blob absolute -top-48 left-[8%] size-[38rem] rounded-full bg-violet-600/25 blur-[130px]" />
      <div className="blob blob-2 absolute top-[35%] -right-48 size-[34rem] rounded-full bg-cyan-500/[0.13] blur-[130px]" />
      <div className="dots absolute inset-0" />
    </div>
  )
}

export default function App() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-40 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Background />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

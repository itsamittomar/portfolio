import { Hero, Marquee } from './components/Hero'
import { Nav } from './components/Nav'
import { About, Contact, Experience, Footer, Projects, Skills } from './components/Sections'

export default function App() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-40 focus:rounded-lg focus:border-3 focus:border-ink focus:bg-yellow focus:px-4 focus:py-2 focus:font-bold"
      >
        Skip to content
      </a>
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

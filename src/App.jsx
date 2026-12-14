import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { CaseStudies } from './components/CaseStudies'
import { Work } from './components/Work'
import { About } from './components/About'
import { Stack } from './components/Stack'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <div className="app-backdrop" aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <CaseStudies />
        <Work />
        <About />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

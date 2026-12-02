import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { CaseStudies } from './components/CaseStudies'
import { Work } from './components/Work'
import { Stack } from './components/Stack'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <CaseStudies />
        <Work />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

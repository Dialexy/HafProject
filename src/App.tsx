import { type JSX } from 'react'
import DisclosureBanner from './components/DisclosureBanner'
import Nav from './components/Nav'
import Hero from './components/Hero'
import ProblemSection from './components/ProblemSection'
import TheorySection from './components/TheorySection'
import ProgrammeSection from './components/ProgrammeSection'
import EligibilitySection from './components/EligibilitySection'
import OutcomesSection from './components/OutcomesSection'
import EvaluationSection from './components/EvaluationSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App(): JSX.Element {
  return (
    <>
      <DisclosureBanner />
      <Nav />
      <Hero />
      <ProblemSection />
      <TheorySection />
      <ProgrammeSection />
      <EligibilitySection />
      <OutcomesSection />
      <EvaluationSection />
      <ContactSection />
      <Footer />
    </>
  )
}

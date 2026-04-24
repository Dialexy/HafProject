import { type JSX } from 'react'
import DisclosureBanner from './components/DisclosureBanner'
import Nav from './components/Nav'
import Hero from './components/Hero'
import AimsSection from './components/AimsSection'
import ProblemSection from './components/ProblemSection'
import TheorySection from './components/TheorySection'
import ProgrammeSection from './components/ProgrammeSection'
import EligibilitySection from './components/EligibilitySection'
import OutcomesSection from './components/OutcomesSection'
import FundingSection from './components/FundingSection'
import EvaluationSection from './components/EvaluationSection'
import ConclusionSection from './components/ConclusionSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App(): JSX.Element {
  return (
    <>
      <DisclosureBanner />
      <Nav />
      <Hero />
      <AimsSection />
      <ProblemSection />
      <TheorySection />
      <ProgrammeSection />
      <EligibilitySection />
      <OutcomesSection />
      <FundingSection />
      <EvaluationSection />
      <ConclusionSection />
      <ContactSection />
      <Footer />
    </>
  )
}

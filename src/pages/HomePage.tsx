import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { HeroSection } from '../components/sections/HeroSection'
import { KpiBar } from '../components/sections/KpiBar'
import { AboutSection } from '../components/sections/AboutSection'
import { CoverageSection } from '../components/sections/CoverageSection'
import { CtaBanner } from '../components/sections/CtaBanner'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <KpiBar />
        <AboutSection />
        <CoverageSection />
        <CtaBanner />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  )
}

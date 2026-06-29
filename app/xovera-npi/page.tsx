import LenisProvider from './lenis-provider'
import ScrollProgress from './components/ScrollProgress'
import AnnouncementBar from './components/AnnouncementBar'
import Nav from './components/Nav'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import Positioning from './components/Positioning'
import ValueProps from './components/ValueProps'
import DemoSection from './components/DemoSection'
import BeforeAfter from './components/BeforeAfter'
import HorizontalScroll from './components/HorizontalScroll'
import Results from './components/Results'
import CTAForm from './components/CTAForm'
import Testimonial from './components/Testimonial'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function XoveraNPIPage() {
  return (
    <LenisProvider>
      <div id="scroll-progress" />
      <ScrollProgress />
      <div className="grain">
        <AnnouncementBar />
        <Nav />
        <main>
          <Hero />
          <StatsBar />
          <Positioning />
          <ValueProps />
          <DemoSection />
          <BeforeAfter />
          <HorizontalScroll />
          <Results />
          <CTAForm />
          <Testimonial />
          <FAQ />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  )
}

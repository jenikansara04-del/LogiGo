import AboutSection from '../components/AboutSection.jsx'
import CTASection from '../components/CTASection.jsx'
import EnterpriseSection from '../components/EnterpriseSection.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../components/Hero.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import Navbar from '../components/Navbar.jsx'
import PartnerSection from '../components/PartnerSection.jsx'
import Services from '../components/Services.jsx'
import Statistics from '../components/Statistics.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'

export default function LandingPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[70] rounded-lg bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <EnterpriseSection />
        <PartnerSection />
        <Services />
        <HowItWorks />
        <WhyChooseUs />
        <Statistics />
        <AboutSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}

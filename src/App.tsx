import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MostTrackSection from './components/MostTrackSection'
import EdgeDiscoveryTeaser from './components/EdgeDiscoveryTeaser'
import HiddenMoneyLeaks from './components/HiddenMoneyLeaks'
import AnalyticsVisualization from './components/AnalyticsVisualization'
import ChartsCollage from './components/ChartsCollage'
import CsvVsNoyrisSection from './components/CsvVsNoyrisSection'
import CompetitorComparison from './components/CompetitorComparison'
import MoneyStatementSection from './components/MoneyStatementSection'
import Testimonials from './components/Testimonials'
import PricingSection from './components/PricingSection'
import FinalCTA from './components/FinalCTA'
import FeaturesPage from './components/FeaturesPage'
import Footer from './components/Footer'

const Docs = lazy(() => import('./pages/Docs'))
const Tools = lazy(() => import('./pages/Tools'))
const EdgePage = lazy(() => import('./pages/EdgePage'))

function Home() {
  const location = useLocation()

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    if (params.get('scrollTo') === 'pricing') {
      const tryScroll = () => {
        const el = document.getElementById('pricing')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
        else requestAnimationFrame(tryScroll)
      }
      requestAnimationFrame(tryScroll)
    }
  }, [location])

  return (
    <div className="page">
      <Hero />
      <div className="divider" />
      <MostTrackSection />
      <div className="divider" />
      <CsvVsNoyrisSection />
      <div className="divider" />
      <EdgeDiscoveryTeaser />
      <div className="divider" />
      <HiddenMoneyLeaks />
      <div className="divider" />
      <AnalyticsVisualization />
      <div className="divider" />
      <ChartsCollage />
      <div className="divider" />
      <CompetitorComparison />
      <div className="divider" />
      <MoneyStatementSection />
      <div className="divider" />
      <Testimonials />
      <div className="divider" />
      <PricingSection />
      <div className="divider" />
      <FinalCTA />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/edge" element={<EdgePage />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  )
}

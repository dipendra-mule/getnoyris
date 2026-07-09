import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import SEO from './seo/SEO'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MostTrackSection from './components/MostTrackSection'
import EdgeDiscoveryTeaser from './components/EdgeDiscoveryTeaser'
import HiddenMoneyLeaks from './components/HiddenMoneyLeaks'
import AnalyticsVisualization from './components/AnalyticsVisualization'
import ChartsCollage from './components/ChartsCollage'
import CsvVsNoyrisSection from './components/CsvVsNoyrisSection'
import GovernorSection from './components/GovernorSection'
import CompetitorComparison from './components/CompetitorComparison'
import GallerySection from './components/GallerySection'
import FAQ from './components/FAQ'
import PricingSection from './components/PricingSection'
import FinalCTA from './components/FinalCTA'
import FeaturesPage from './components/FeaturesPage'
import Footer from './components/Footer'

const Docs = lazy(() => import('./pages/Docs'))
const Tools = lazy(() => import('./pages/Tools'))
const EdgePage = lazy(() => import('./pages/EdgePage'))
const PricingPage = lazy(() => import('./pages/PricingPage'))
const RefundPage = lazy(() => import('./pages/RefundPage'))

function Gradient({ top, left, right, bottom, size = 600 }: { top?: string; left?: string; right?: string; bottom?: string; size?: number }) {
  return (
    <div style={{
      position: 'absolute', top, left, right, bottom,
      width: size, height: size, borderRadius: '50%', transform: top ? 'translateY(-50%)' : undefined,
      background: 'radial-gradient(circle, rgba(212,167,44,0.12) 0%, transparent 65%)',
      pointerEvents: 'none', zIndex: 0,
    }} />
  )
}

function SectionWrap({ children, gradient }: { children: React.ReactNode; gradient: React.ReactNode }) {
  return (
    <div style={{ position: 'relative' }}>
      {gradient}
      {children}
    </div>
  )
}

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
    <main>
      <SEO
        title="Prop Firm Challenge Tracker & Analytics Desktop App"
        description="A desktop prop firm challenge tracker built for passing FTMO, 5ers, Apex, Topstep & more. Track compliance, daily loss, drawdown limits, and find your trading edge. 100% offline."
        canonical="https://noyris.app/"
        jsonLd={{
          '@type': 'WebPage',
          '@id': 'https://noyris.app/',
          name: 'NOYRIS — Trading Journal & Analytics Desktop App',
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://noyris.app/' },
            ],
          },
        }}
      />
      <Hero />
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" left="5%" size={900} />}><MostTrackSection /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" right="5%" size={900} />}><CsvVsNoyrisSection /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" left="8%" size={900} />}><GovernorSection /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" right="8%" size={900} />}><EdgeDiscoveryTeaser /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" left="5%" size={900} />}><HiddenMoneyLeaks /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" right="5%" size={900} />}><AnalyticsVisualization /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" left="10%" size={900} />}><ChartsCollage /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" right="10%" size={900} />}><CompetitorComparison /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" left="5%" size={900} />}><GallerySection /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" right="5%" size={900} />}><FAQ /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" left="8%" size={900} />}><PricingSection /></SectionWrap>
      <div className="divider" />
      <SectionWrap gradient={<Gradient top="-400px" right="8%" size={900} />}><FinalCTA /></SectionWrap>
    </main>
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
          <Route path="/features/:featureSlug" element={<FeaturesPage />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/docs/:docSlug" element={<Docs />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/tools/:toolSlug" element={<Tools />} />
          <Route path="/edge" element={<EdgePage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/refund-policy" element={<RefundPage />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  )
}

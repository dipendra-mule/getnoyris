import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import SEO from '../seo/SEO'
import DashboardSection from './DashboardSection'
import TradeLoggingSection from './TradeLoggingSection'
import EdgeDiscoverySection from './EdgeDiscoverySection'
import CrossAnalyzeSection from './CrossAnalyzeSection'
import FormulaEngineSection from './FormulaEngineSection'
import CsvImportSection from './CsvImportSection'
import ThemeSettingsSection from './ThemeSettingsSection'
import CustomFieldsSection from './CustomFieldsSection'
import ExportSection from './ExportSection'
import RoadmapSection from './RoadmapSection'

const FEATURE_SLUGS: Record<string, string> = {
  'dashboard-analytics': 'features-dashboard',
  'trade-logging': 'features-logging',
  'edge-discovery': 'features-edge',
  'cross-analysis': 'cross-analyze',
  'formula-engine': 'features-formula',
  'csv-import': 'features-csv',
  'themes-customization': 'features-themes',
  'custom-fields': 'features-custom-fields',
  'export-reporting': 'features-export',
  'roadmap': 'features-roadmap',
}

const REVERSE_SLUGS: Record<string, string> = {}
for (const [slug, id] of Object.entries(FEATURE_SLUGS)) {
  REVERSE_SLUGS[id] = slug
}

const FEATURE_META: Record<string, { title: string; description: string; keywords: string }> = {
  'features-dashboard': {
    title: 'Dashboard & Analytics',
    description: 'Track your trading performance with KPI cards, 14 chart types including equity curve, Monte Carlo simulation, and a custom chart builder. Real-time filters by date, strategy, and tags.',
    keywords: 'trading dashboard, trading performance tracker, equity curve chart, Monte Carlo trading simulation, custom chart builder trading',
  },
  'features-logging': {
    title: 'Trade Logging',
    description: 'Log trades with a 3-phase system: pre-trade plan, entry execution, and post-trade review. Track discipline scores, emotions, mistakes, and attach screenshots.',
    keywords: 'trade logging software, trading journal, log trades, trade entry system, post trade review, trading discipline tracker',
  },
  'features-edge': {
    title: 'Automatic Edge Discovery',
    description: 'Automatically discover your winning and losing trading patterns. NOYRIS analyzes every trade across strategy, pair, session, direction, and custom fields to find statistically significant edges.',
    keywords: 'automatic edge discovery, trading edge finder, statistical edge detection, trading pattern analysis, find winning setups, trading edge software',
  },
  'cross-analyze': {
    title: 'Cross Analysis',
    description: 'Compare any two trading dimensions side by side. Answer questions like "Does Strategy A work better in London or New York?" with win rate, R multiple, and trade count data.',
    keywords: 'trading cross analysis, compare trading strategies, strategy session analysis, dimension comparison trading, trade performance comparison',
  },
  'features-formula': {
    title: 'Formula Engine',
    description: 'Create custom trading formulas using Math.js. Calculate risk-adjusted return, slippage costs, expectancy, and more. No programming knowledge required.',
    keywords: 'trading formula engine, custom trading formulas, math js trading, risk adjusted return calculator, trading metrics formula',
  },
  'features-csv': {
    title: 'CSV Import',
    description: 'Import trades from any broker with auto-detection. Supports MetaTrader, ThinkorSwim, Interactive Brokers, NinjaTrader, TradeStation, and generic CSV. Column mapping and transform rules included.',
    keywords: 'import trades from broker, csv trade import, metatrader import, thinkorswim import, interactive brokers import, trading journal csv',
  },
  'features-themes': {
    title: '85+ Themes & Customization',
    description: 'Customize your trading journal with 85+ handcrafted themes across dark, light, dim, and special groups. 8 card styles, adjustable font scale, and custom theme builder.',
    keywords: 'trading app themes, dark theme trading journal, customize trading software, trading journal appearance, theme builder trading',
  },
  'features-custom-fields': {
    title: 'Custom Fields & Data Lab',
    description: 'Create custom data fields of any type: number, text, boolean, select, or formula. Use them in trade forms, charts, edge discovery, and cross analysis.',
    keywords: 'custom trading fields, trading data lab, custom data fields trading, trading journal custom fields, formula fields trading',
  },
  'features-export': {
    title: 'Export & Reporting',
    description: 'Export your trading data as CSV, PDF performance reports, chart images (PNG/SVG), or full journal JSON snapshots for backup.',
    keywords: 'export trading data, trading report pdf, trading journal export, trading performance report, backup trading data',
  },
  'features-roadmap': {
    title: 'Roadmap',
    description: 'See what\'s coming next in NOYRIS: mobile companion, collaborative sharing, AI trade analysis, multi-broker sync, and more.',
    keywords: 'noyris roadmap, trading app updates, trading journal features coming soon, trading software roadmap',
  },
}

export default function FeaturesPage() {
  const { featureSlug } = useParams<{ featureSlug: string }>()
  const navigate = useNavigate()
  const sectionId = featureSlug ? FEATURE_SLUGS[featureSlug] : undefined

  useEffect(() => {
    if (featureSlug && !sectionId) {
      navigate('/features', { replace: true })
    }
  }, [featureSlug, sectionId, navigate])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [featureSlug])

  const meta = sectionId ? FEATURE_META[sectionId] : null

  const renderSection = () => {
    switch (sectionId) {
      case 'features-dashboard': return <DashboardSection />
      case 'features-logging': return <TradeLoggingSection />
      case 'features-edge': return <EdgeDiscoverySection />
      case 'cross-analyze': return <CrossAnalyzeSection />
      case 'features-formula': return <FormulaEngineSection />
      case 'features-csv': return <CsvImportSection />
      case 'features-themes': return <ThemeSettingsSection />
      case 'features-custom-fields': return <CustomFieldsSection />
      case 'features-export': return <ExportSection />
      case 'features-roadmap': return <RoadmapSection />
      default: return null
    }
  }

  if (featureSlug && meta) {
    return (
      <main>
        <SEO
          title={meta.title}
          description={meta.description}
          canonical={`https://noyris.app/features/${featureSlug}`}
          keywords={meta.keywords}
          jsonLd={{
            '@type': 'WebPage',
            name: `${meta.title} — NOYRIS`,
            description: meta.description,
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://noyris.app/' },
                { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://noyris.app/features' },
                { '@type': 'ListItem', position: 3, name: meta.title, item: `https://noyris.app/features/${featureSlug}` },
              ],
            },
          }}
        />
        {renderSection()}
      </main>
    )
  }

  return (
    <main>
      <SEO
        title="Features"
        description="Explore every feature of NOYRIS: prop firm challenge tracking, compliance monitoring, dashboard, edge discovery, formula engine, and more."
        canonical="https://noyris.app/features"
        keywords="noyris features, prop firm challenge tracker, funded trader tools, FTMO challenge tracker, edge discovery, trading analytics"
        jsonLd={{
          '@type': 'WebPage',
          '@id': 'https://noyris.app/features',
          name: 'NOYRIS Features',
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://noyris.app/' },
              { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://noyris.app/features' },
            ],
          },
        }}
      />
      <DashboardSection />
      <div className="divider" />
      <TradeLoggingSection />
      <div className="divider" />
      <EdgeDiscoverySection />
      <div className="divider" />
      <CrossAnalyzeSection />
      <div className="divider" />
      <FormulaEngineSection />
      <div className="divider" />
      <CsvImportSection />
      <div className="divider" />
      <ThemeSettingsSection />
      <div className="divider" />
      <CustomFieldsSection />
      <div className="divider" />
      <ExportSection />
      <div className="divider" />
      <RoadmapSection />
    </main>
  )
}

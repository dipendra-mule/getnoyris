import { useEffect } from 'react'
import DashboardSection from './DashboardSection'
import TradeLoggingSection from './TradeLoggingSection'
import EdgeDiscoverySection from './EdgeDiscoverySection'
import CrossAnalyzeSection from './CrossAnalyzeSection'
import DataLabSection from './DataLabSection'
import FormulaEngineSection from './FormulaEngineSection'
import CsvImportSection from './CsvImportSection'
import ThemeSettingsSection from './ThemeSettingsSection'
import CustomFieldsSection from './CustomFieldsSection'
import ExportSection from './ExportSection'
import RoadmapSection from './RoadmapSection'

export default function FeaturesPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="page">
      <DashboardSection />
      <div className="divider" />
      <TradeLoggingSection />
      <div className="divider" />
      <EdgeDiscoverySection />
      <div className="divider" />
      <CrossAnalyzeSection />
      <div className="divider" />
      <DataLabSection />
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
    </div>
  )
}

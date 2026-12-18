import { ArrowDown, Boxes, Database, ServerCog, Workflow } from 'lucide-react'
import { useState } from 'react'
import { SectionHeading } from './SectionHeading'

const layers = [
  {
    step: '01',
    label: 'External systems',
    detail: 'Banking · APIs · Files',
    icon: Boxes,
    summary:
      'Connecting SyteLine with banking, external systems, and operational services through structured file-based and API data exchange.',
    capabilities: ['Bank H2H & ACK Processing', 'SFTP & File-based Integrations', 'XML / JSON Payloads', 'External Enterprise Services'],
  },
  {
    step: '02',
    label: 'Integration layer',
    detail: 'SOAP · REST · H2H · Automation',
    icon: Workflow,
    summary:
      'Building integrations between SyteLine and external systems, including banking H2H, ACK processing, SOAP/REST APIs, automated workflows, and data reconciliation.',
    capabilities: ['SOAP / REST APIs', 'Validation & Mapping', 'Error Handling & Retry', 'Data Migration & Reconciliation'],
  },
  {
    step: '03',
    label: 'Infor SyteLine',
    detail: 'Mongoose · IDOs · Event Handlers',
    icon: ServerCog,
    summary:
      'Extending Infor SyteLine to meet customer-specific business requirements through maintainable forms, business objects, event handlers, and server-side logic.',
    capabilities: ['Mongoose / WinStudio Forms', 'Custom IDOs & IDO Methods', 'Event Handlers', 'Custom Assemblies · C# / .NET'],
  },
  {
    step: '04',
    label: 'SQL Server / Database',
    detail: 'Queries · Procedures · Validation',
    icon: Database,
    summary:
      'Supporting ERP operations with structured data processing, stored procedures, staging/live validation routines, and performance troubleshooting.',
    capabilities: ['SQL Server & MySQL', 'Complex Queries & Procedures', 'Data Validation & Reconciliation', 'Performance Troubleshooting'],
  },
]

export function Modules() {
  const [activeIndex, setActiveIndex] = useState(2)
  const activeLayer = layers[activeIndex]
  const ActiveIcon = activeLayer.icon

  return (
    <section id="architecture" className="section modules">
      <div className="container">
        <div className="modules-top">
          <SectionHeading
            kicker="Technical architecture"
            title="Enterprise systems connected end to end."
            text="A practical view of how ERP customization, integration, and data engineering work together around Infor SyteLine."
          />
          <ServerCog className="modules-icon" size={44} strokeWidth={1} aria-hidden="true" />
        </div>
        <div className="architecture-flow" role="tablist" aria-label="Technical architecture layers">
          {layers.map(({ step, label, detail, icon: Icon }, index) => {
            const isSelected = index === activeIndex
            return (
              <div className="architecture-step" data-reveal key={label}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`arch-panel-${step}`}
                  id={`arch-tab-${step}`}
                  className={`architecture-layer ${isSelected ? 'is-active' : ''}`}
                  data-tilt="3"
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="architecture-layer-icon">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div className="architecture-layer-text">
                    <strong>{label}</strong>
                    <span>{detail}</span>
                  </div>
                </button>
                {index < layers.length - 1 && (
                  <div
                    className={`architecture-connector ${
                      index < activeIndex ? 'is-passed' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <ArrowDown className="architecture-arrow" size={16} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
        <div
          className="architecture-detail"
          role="tabpanel"
          id={`arch-panel-${activeLayer.step}`}
          aria-labelledby={`arch-tab-${activeLayer.step}`}
          key={activeLayer.step}
        >
          <div className="architecture-detail-head">
            <span className="architecture-detail-step">
              <ActiveIcon size={15} aria-hidden="true" />
              LAYER {activeLayer.step} · {activeLayer.label.toUpperCase()}
            </span>
            <p>{activeLayer.summary}</p>
          </div>
          <div className="architecture-detail-tags">
            {activeLayer.capabilities.map((cap) => (
              <span key={cap}>{cap}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

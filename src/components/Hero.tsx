import { ArrowDownRight, ArrowRight, Database, Eye, Network, Settings2 } from 'lucide-react'
import { profile } from '../data/profile'

type Props = {
  onPreviewResume: () => void
}

export function Hero({ onPreviewResume }: Props) {
  const resumeLink =
    profile.resume && !profile.resume.startsWith('[') ? profile.resume : undefined

  return (
    <section id="home" className="hero section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> ERP development &amp; customization
          </p>
          <h1>
            {profile.name}
            <em>{profile.title}</em>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              <span>View My Work</span>
              <ArrowRight className="btn-arrow" size={17} aria-hidden="true" />
            </a>
            {resumeLink && (
              <div className="resume-action-group">
                <a className="button button-quiet" href={resumeLink} download>
                  Download Resume <ArrowDownRight size={17} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="icon-preview-btn"
                  onClick={onPreviewResume}
                  aria-label="Preview resume PDF"
                  title="Preview Resume"
                >
                  <Eye size={16} aria-hidden="true" />
                </button>
              </div>
            )}
            <a className="button button-quiet" href="#contact">
              Contact Me <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="system-visual-stage">
          <div
            className="system-visual"
            data-tilt="7"
            role="img"
            aria-label="Illustration representing connected enterprise systems"
          >
            <div className="visual-glare" aria-hidden="true" />
            <div className="visual-top">
              <span>ERP SYSTEMS</span>
              <span className="core-live">
                <span className="live-dot" aria-hidden="true" />
                <i>CORE</i>
              </span>
            </div>
            <svg
              className="visual-lines"
              viewBox="0 0 430 370"
              fill="none"
              aria-hidden="true"
            >
              <path className="visual-wire" d="M215 185 L91 109" />
              <path className="visual-wire" d="M215 185 L343 111" />
              <path className="visual-wire" d="M215 185 L302 282" />
              <path
                className="visual-pulse-line pulse-sql"
                d="M215 185 L91 109"
                pathLength="100"
              />
              <path
                className="visual-pulse-line pulse-int"
                d="M215 185 L343 111"
                pathLength="100"
              />
              <path
                className="visual-pulse-line visual-pulse-warm pulse-ido"
                d="M215 185 L302 282"
                pathLength="100"
              />
              <circle cx="215" cy="185" r="4" />
              <circle cx="91" cy="109" r="3" />
              <circle cx="343" cy="111" r="3" />
              <circle cx="302" cy="282" r="3" />
            </svg>
            <div className="visual-core">
              <Settings2 size={39} strokeWidth={1.45} aria-hidden="true" />
              <strong>SyteLine</strong>
              <small>Enterprise Core</small>
            </div>
            <div className="visual-node node-one">
              <Database size={18} aria-hidden="true" />
              <span>SQL SERVER</span>
            </div>
            <div className="visual-node node-two">
              <Network size={18} aria-hidden="true" />
              <span>INTEGRATION</span>
            </div>
            <div className="visual-node node-three">
              <span className="node-dot" />
              <span>IDOs / EVENTS</span>
            </div>
            <div className="visual-footer">
              <span>DATA</span>
              <span>•</span>
              <span>SOFTWARE</span>
              <span>•</span>
              <span>OUTCOMES</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

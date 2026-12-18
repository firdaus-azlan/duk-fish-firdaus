import { Download, ExternalLink, X } from 'lucide-react'
import { useEffect } from 'react'

type Props = {
  open: boolean
  resumeUrl: string
  onClose: () => void
}

export function ResumeModal({ open, resumeUrl, onClose }: Props) {
  useEffect(() => {
    if (!open) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="resume-modal">
        <div className="resume-modal-head">
          <div>
            <span className="resume-modal-kicker">PDF PREVIEW</span>
            <h3 id="resume-modal-title">Firdaus Azlan — Resume</h3>
          </div>
          <div className="resume-modal-actions">
            <a
              className="modal-action"
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Open</span>
            </a>
            <a className="modal-action modal-action-primary" href={resumeUrl} download>
              <Download size={15} aria-hidden="true" />
              <span>Download</span>
            </a>
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="resume-modal-body">
          <object data={`${resumeUrl}#view=FitH`} type="application/pdf" aria-label="Firdaus Azlan Resume Preview">
            <div className="resume-modal-fallback">
              <p>Inline PDF preview isn’t supported in this browser.</p>
              <div className="resume-modal-fallback-actions">
                <a className="modal-action" href={resumeUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={15} aria-hidden="true" />
                  <span>Open in New Tab</span>
                </a>
                <a className="modal-action modal-action-primary" href={resumeUrl} download>
                  <Download size={15} aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  )
}

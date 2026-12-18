import { Check, Copy, Download, Eye, Link2, Mail } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/profile'
import { SectionHeading } from './SectionHeading'

const isConfigured = (value: string) => value && !value.startsWith('[')

type Props = {
  onPreviewResume: () => void
}

export function Contact({ onPreviewResume }: Props) {
  const [copied, setCopied] = useState(false)
  const emailLink = isConfigured(profile.email) ? `mailto:${profile.email}` : undefined
  const resumeLink = isConfigured(profile.resume) ? profile.resume : undefined

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      const input = document.createElement('input')
      input.value = profile.email
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" className="section contact">
      <div className="container contact-grid">
        <div>
          <SectionHeading
            kicker="Contact"
            title="Let’s build something useful."
            text="I’m open to opportunities in software development, enterprise applications, data migration, system integration, automation, and related roles."
          />
        </div>
        <div className="contact-card" data-reveal>
          {emailLink && (
            <div className="contact-row">
              <Mail size={19} aria-hidden="true" />
              <div>
                <small>Email</small>
                <a href={emailLink}>{profile.email}</a>
              </div>
              <button
                type="button"
                className={`contact-chip ${copied ? 'is-copied' : ''}`}
                onClick={copyEmail}
                aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          )}
          {isConfigured(profile.linkedIn) && (
            <div className="contact-row">
              <Link2 size={19} aria-hidden="true" />
              <div>
                <small>LinkedIn</small>
                <a href={profile.linkedIn} target="_blank" rel="noopener noreferrer">
                  Firdaus Azlan
                </a>
              </div>
            </div>
          )}
          {resumeLink && (
            <div className="contact-row">
              <Download size={19} aria-hidden="true" />
              <div>
                <small>Resume</small>
                <a href={resumeLink} download>
                  Download my resume
                </a>
              </div>
              <button
                type="button"
                className="contact-chip"
                onClick={onPreviewResume}
                aria-label="Preview resume PDF"
              >
                <Eye size={14} aria-hidden="true" />
                <span>Preview</span>
              </button>
            </div>
          )}
          {!emailLink && !isConfigured(profile.linkedIn) && !resumeLink && (
            <p className="contact-empty">
              Contact details are being updated. Please check back soon.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

import { CalendarDays, ChevronRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { experience } from '../data/profile'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return

    const items = Array.from(timeline.querySelectorAll<HTMLElement>('.timeline-item'))
    let frameId = 0

    const updateTimeline = () => {
      frameId = 0
      const triggerY = window.innerHeight * 0.68

      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect()
        const dotY = rect.top + 8
        const reached = dotY <= triggerY
        item.classList.toggle('is-reached', reached)

        if (index < items.length - 1) {
          const nextRect = items[index + 1].getBoundingClientRect()
          const nextDotY = nextRect.top + 8
          const span = Math.max(1, nextDotY - dotY)
          const fill = Math.min(1, Math.max(0, (triggerY - dotY) / span))
          item.style.setProperty('--seg-fill', fill.toFixed(4))
        }
      })
    }

    const onScroll = () => {
      if (!frameId) frameId = requestAnimationFrame(updateTimeline)
    }

    updateTimeline()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frameId) cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeading
          kicker="Professional experience"
          title="Infor SyteLine ERP development, grounded in business processes."
          text="A capability-led view of the ERP development, integration, data, and enterprise software work represented by this portfolio."
        />
        <div className="timeline" ref={timelineRef}>
          {experience.map((item, index) => (
            <article
              className={`timeline-item ${index === 0 ? 'timeline-item-primary' : ''}`}
              data-reveal
              key={`${item.project}-${index}`}
            >
              <div className="timeline-date">
                <CalendarDays size={16} aria-hidden="true" />
                {item.period}
              </div>
              <div className="timeline-marker">
                <span className="timeline-dot" aria-hidden="true" />
                {index < experience.length - 1 && (
                  <span className="timeline-line" aria-hidden="true">
                    <span className="timeline-line-fill" />
                  </span>
                )}
              </div>
              <div className="experience-card">
                <div className="experience-head">
                  <div>
                    <p className="project-name">{item.project}</p>
                    <h3>{item.role}</h3>
                  </div>
                  <span className="environment">{item.environment}</span>
                </div>
                <div className="experience-body">
                  <div>
                    <h4>Focus</h4>
                    <ul>
                      {item.responsibilities.map((task) => (
                        <li key={task}>
                          <ChevronRight size={14} aria-hidden="true" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Technologies</h4>
                    <div className="tags">
                      {item.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

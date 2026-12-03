import { useTranslation } from 'react-i18next'
import './Studies.css'
import { useState, useEffect, useRef } from 'react'
import Qualifications from './Qualifications'
import interestsImage from './assets/img/test_interessos.png'
import occupationsImage from './assets/img/ocupaciones.png'


const keepOpenedAccordionVisible = (event: Event) => {
    const details = event.target
    if (!(details instanceof HTMLDetailsElement) || !details.open) return

    const summary = details.querySelector('summary')
    if (!summary) return

    requestAnimationFrame(() => {
        if (!details.isConnected) return

        const { top, bottom } = summary.getBoundingClientRect()
        const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0
        const visibleTop = headerHeight + 12

        if (top < visibleTop) {
            window.scrollBy({ top: top - visibleTop, behavior: 'smooth' })
        } else if (bottom > window.innerHeight) {
            window.scrollBy({ top: bottom - window.innerHeight, behavior: 'smooth' })
        }
    })
}

const AnimatedCounter = ({ value, duration = 1000, isActive }: { value: number; duration?: number; isActive: boolean }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!isActive) return
        
        setCount(0)
        const startTime = Date.now()
        const interval = setInterval(() => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            setCount(Math.floor(value * progress))
        }, 16)

        return () => clearInterval(interval)
    }, [value, duration, isActive])

    return <span>{count}</span>
}

const sampleStudies = [
  {
    id: 'dam',
    school: 'Institut Obert de Catalunya',
    studyHours: 1500,
    practiceHours: 500,
  },
  {
    id: 'bootcamp',
    school: 'IT Academy ',
    studyHours: 500,
    practiceHours: 160,
  },
];

function Studies() {
    const { t } = useTranslation()
    const [index, setIndex] = useState(0)
    const circleRefs = useRef<Map<number, HTMLLIElement | null>>(new Map())
    const studiesSectionRef = useRef<HTMLElement | null>(null)
    const items = sampleStudies // reemplaza por tus estudios reales
    const profileTabs = ['general', 'capabilities', 'competencies', 'objectives'] as const
    const profileItemKeys = {
        capabilities: ['autonomy', 'initiative', 'organization', 'teamwork', 'problemSolving'],
        competencies: ['systems', 'databases', 'applications', 'interfaces', 'mobile', 'erp', 'testing', 'documentation', 'resolution'],
        objectives: ['systems', 'databases', 'applications', 'interfaces', 'mobile', 'distributed', 'erp', 'testing', 'documentation', 'professional'],
    } as const

    const prev = () => setIndex((i) => (i - 1 + items.length) % items.length)
    const next = () => setIndex((i) => (i + 1) % items.length)
    const goTo = (i: number) => setIndex(i)

    useEffect(() => {
        circleRefs.current.forEach((circle, idx) => {
            if (!circle) return
            const circleElements = circle.querySelectorAll('.study-hours-circle') as NodeListOf<HTMLDivElement>
            if (idx === index) {
                circleElements.forEach(el => el.classList.add('visible'))
            } else {
                circleElements.forEach(el => el.classList.remove('visible'))
            }
        })
    }, [index])

    useEffect(() => {
        const section = studiesSectionRef.current
        if (!section) return

        section.addEventListener('toggle', keepOpenedAccordionVisible, true)
        return () => section.removeEventListener('toggle', keepOpenedAccordionVisible, true)
    }, [])

    if (!items || items.length === 0) return null

    return (
        <section ref={studiesSectionRef} className="studies-section" id="estudios">
            <div className="studies-shell">
                <h2 className="studies-title">{t('title.studies')}</h2>

                <div className="slider">
                    <button className="slider-btn prev" onClick={prev} aria-label="Anterior">
                        ‹
                    </button>

                    <div className="slides-wrapper">
                        <ul
                            className="slides"
                            style={{ transform: `translateX(-${index * 100}%)` }}
                        >
                            {items.map((s, i) => (
                                <li
                                    key={i}
                                    className={`slide ${i === index ? 'active' : ''}`}
                                    aria-hidden={i === index ? 'false' : 'true'}
                                    ref={(el) => {
                                        if (el) {
                                            circleRefs.current.set(i, el)
                                        } else {
                                            circleRefs.current.delete(i)
                                        }
                                    }}
                                >
                                    <h3 className="study-title">{t(`studies.${s.id}.title`)}</h3>
                                    <h4 className="study-school">{s.school}</h4>
                                    <time className="study-date">{t(`studies.${s.id}.date`)}</time>
                                    <p className="study-desc">{t(`studies.${s.id}.description`)}</p>

                                    <div className="study-hours-grid">
                                        <div className="study-hours-card">
                                            <div className="study-hours-circle">
                                                <span className="study-hours-value"><AnimatedCounter value={s.studyHours} duration={700} isActive={i === index} /> h</span>
                                            </div>
                                            <p className="study-hours-label">{t(`studies.labels.studyHours`)}</p>
                                        </div>
                                        <div className="study-hours-card">
                                            <div className="study-hours-circle">
                                                <span className="study-hours-value"><AnimatedCounter value={s.practiceHours} duration={700} isActive={i === index} /> h</span>
                                            </div>
                                            <p className="study-hours-label">{t(`studies.labels.practiceHours`)}</p>
                                        </div>
                                    </div>
                                    {s.id === 'dam' && (
                                        <div className="study-actions">
                                            <section className="study-detail-group" aria-labelledby="dam-profile-heading">
                                                <h4 className="study-detail-title" id="dam-profile-heading">{t('studies.dam.profile.title')}</h4>
                                                <div className="activity-accordion">
                                                    {profileTabs.map((tab) => (
                                                        <details className="activity-accordion-item" key={tab} name="dam-profile-sections">
                                                            <summary>{t(`studies.dam.profile.tabs.${tab}`)}</summary>
                                                            <div className="activity-accordion-content">
                                                                {tab === 'general' ? (
                                                                    <p>{t('studies.dam.profile.sections.general.content')}</p>
                                                                ) : (
                                                                    <ul>
                                                                        {profileItemKeys[tab].map((key) => (
                                                                            <li key={key}>{t(`studies.dam.profile.sections.${tab}.items.${key}`)}</li>
                                                                        ))}
                                                                    </ul>
                                                                )}
                                                            </div>
                                                        </details>
                                                    ))}
                                                </div>
                                            </section>
                                            <Qualifications />
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button className="slider-btn next" onClick={next} aria-label="Siguiente">
                        ›
                    </button>
                </div>

                <div className="dots">
                    {items.map((_, i) => (
                        <button
                            key={i}
                            className={`dot ${i === index ? 'active' : ''}`}
                            onClick={() => goTo(i)}
                            aria-label={`Ir al estudio ${i + 1}`}
                        />
                    ))}
                </div>
            </div>

            <div className="activity-sections">
                <section className="activity-section" id="actividad-2" aria-labelledby="activity-2-title">
                    <h2 className="activity-title" id="activity-2-title">{t('activities.interests.title')}</h2>
                    <div className="activity-card">
                        <h3>{t('activities.interests.identification')}</h3>
                        <img
                            className="interests-image"
                            src={interestsImage}
                            alt={t('activities.interests.imageAlt')}
                        />
                        <h3 className="occupations-title">{t('activities.interests.occupations')}</h3>
                        <img
                            className="interests-image"
                            src={occupationsImage}
                            alt={t('activities.interests.occupationsImageAlt')}
                        />
                    </div>
                </section>

                <section className="activity-section" id="actividad-3" aria-labelledby="activity-3-title">
                    <h2 className="activity-title" id="activity-3-title">{t('activities.personal.title')}</h2>

                    <section className="activity-subsection" aria-labelledby="personal-brand-title">
                        <h3 className="activity-subtitle" id="personal-brand-title">{t('activities.personal.brand.title')}</h3>
                        <div className="activity-accordion">
                            {(['presence', 'risks', 'selection', 'actions'] as const).map((key) => (
                                <details className="activity-accordion-item" key={key} name="personal-brand-sections">
                                    <summary>{t(`activities.personal.brand.sections.${key}.title`)}</summary>
                                    <div className="activity-accordion-content">
                                        {key === 'actions' ? (
                                            <ul>
                                                {(['privacy', 'platforms', 'audits'] as const).map((action) => (
                                                    <li key={action}>
                                                        {t(`activities.personal.brand.sections.actions.items.${action}`)}
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p>{t(`activities.personal.brand.sections.${key}.content`)}</p>
                                        )}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </section>

                    <section className="activity-subsection" aria-labelledby="learning-environment-title">
                        <h3 className="activity-subtitle" id="learning-environment-title">{t('activities.personal.learning.title')}</h3>
                        <p className="learning-intro">{t('activities.personal.learning.intro')}</p>
                        <div className="activity-accordion">
                            {(['mobile', 'web', 'data', 'ai'] as const).map((key, index) => (
                                <details className="activity-accordion-item" key={key} name="learning-environment-sections">
                                    <summary>
                                        {index + 1}. {t(`activities.personal.learning.areas.${key}.title`)}
                                    </summary>
                                    <div className="activity-accordion-content">
                                        <p><strong>{t('activities.personal.learning.sources')}</strong> {t(`activities.personal.learning.areas.${key}.sources`)}</p>
                                        <p><strong>{t('activities.personal.learning.tools')}</strong> {t(`activities.personal.learning.areas.${key}.tools`)}</p>
                                    </div>
                                </details>
                            ))}
                        </div>
                    </section>

                    <section className="activity-subsection" id="reflexion" aria-labelledby="reflection-title">
                        <h3 className="activity-subtitle" id="reflection-title">{t('activities.personal.reflection.title')}</h3>
                        <div className="activity-accordion">
                            <details className="activity-accordion-item" name="reflection-sections">
                                <summary>{t('activities.personal.reflection.learning.title')}</summary>
                                <div className="activity-accordion-content">
                                    <p>{t('activities.personal.reflection.learning.content')}</p>
                                </div>
                            </details>
                            <details className="activity-accordion-item" name="reflection-sections">
                                <summary>{t('activities.personal.reflection.goals.title')}</summary>
                                <div className="activity-accordion-content">
                                    <p>{t('activities.personal.reflection.goals.intro')}</p>
                                    <ol className="career-goals">
                                        {(['short', 'medium', 'long'] as const).map((key) => (
                                            <li key={key}>
                                                <h4>{t(`activities.personal.reflection.goals.stages.${key}.title`)}</h4>
                                                <p><strong>{t('activities.personal.reflection.goals.actions')}</strong> {t(`activities.personal.reflection.goals.stages.${key}.actions`)}</p>
                                                <p><strong>{t('activities.personal.reflection.goals.outcome')}</strong> {t(`activities.personal.reflection.goals.stages.${key}.outcome`)}</p>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </details>
                        </div>
                    </section>
                </section>
            </div>
        </section>
    )
}

export default Studies
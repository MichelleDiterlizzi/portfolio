import { useTranslation } from 'react-i18next'
import './Studies.css'
import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import Qualifications from './Qualifications'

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

type ProfileTab = 'general' | 'capabilities' | 'competencies' | 'objectives'

function Studies() {
    const [index, setIndex] = useState(0)
    const [isProfileOpen, setIsProfileOpen] = useState(false)
    const [activeProfileTab, setActiveProfileTab] = useState<ProfileTab>('general')
    const circleRefs = useRef<Map<number, HTMLLIElement | null>>(new Map())
    const profileTabRefs = useRef<Array<HTMLButtonElement | null>>([])
    const profileButtonRef = useRef<HTMLButtonElement | null>(null)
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
    const closeProfile = () => {
        setIsProfileOpen(false)
        profileButtonRef.current?.focus()
    }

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
        if (!isProfileOpen) return

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') closeProfile()
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [isProfileOpen])

    if (!items || items.length === 0) return null

    const { t } = useTranslation();

    return (
        <section className="studies-section" id="estudios">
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
                                            <button
                                                ref={profileButtonRef}
                                                className="profile-open-button"
                                                type="button"
                                                onClick={() => {
                                                    setActiveProfileTab('general')
                                                    setIsProfileOpen(true)
                                                }}
                                            >
                                                {t('studies.dam.profile.button')}
                                            </button>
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
            {isProfileOpen && createPortal(
                <div
                    className="profile-modal-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) closeProfile()
                    }}
                >
                    <section
                        className="profile-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="dam-profile-title"
                    >
                        <div className="profile-modal-header">
                            <h3 id="dam-profile-title">{t('studies.dam.profile.title')}</h3>
                            <button
                                className="profile-close-button"
                                type="button"
                                onClick={closeProfile}
                                aria-label={t('studies.dam.profile.close')}
                                autoFocus
                            >
                                ×
                            </button>
                        </div>
                        <div className="profile-tabs" role="tablist" aria-label={t('studies.dam.profile.title')}>
                            {profileTabs.map((tab, tabIndex) => (
                                <button
                                    key={tab}
                                    ref={(element) => { profileTabRefs.current[tabIndex] = element }}
                                    className={`profile-tab${activeProfileTab === tab ? ' active' : ''}`}
                                    id={`dam-profile-tab-${tab}`}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeProfileTab === tab}
                                    aria-controls="dam-profile-panel"
                                    tabIndex={activeProfileTab === tab ? 0 : -1}
                                    onClick={() => setActiveProfileTab(tab)}
                                    onKeyDown={(event) => {
                                        const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
                                        if (!direction) return
                                        event.preventDefault()
                                        const nextIndex = (tabIndex + direction + profileTabs.length) % profileTabs.length
                                        setActiveProfileTab(profileTabs[nextIndex])
                                        profileTabRefs.current[nextIndex]?.focus()
                                    }}
                                >
                                    {t(`studies.dam.profile.tabs.${tab}`)}
                                </button>
                            ))}
                        </div>
                        <div
                            className="profile-tab-panel"
                            id="dam-profile-panel"
                            role="tabpanel"
                            aria-labelledby={`dam-profile-tab-${activeProfileTab}`}
                        >
                            {activeProfileTab === 'general' ? (
                                <p>{t('studies.dam.profile.sections.general.content')}</p>
                            ) : (
                                <ul>
                                    {profileItemKeys[activeProfileTab].map((key) => (
                                        <li key={key}>{t(`studies.dam.profile.sections.${activeProfileTab}.items.${key}`)}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </section>
                </div>,
                document.body
            )}
        </section>
    )
}

export default Studies
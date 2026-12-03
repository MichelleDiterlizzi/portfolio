import { useEffect, useState } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { useTranslation } from 'react-i18next'; // 1. Importas el hook
import './i18n';

const navItems = [
    { href: '#sobre-mi', label: 'nav.aboutMe' },
    { href: '#estudios', label: 'nav.studies' },
    { href: '#actividad-2', label: 'nav.activity2' },
    { href: '#actividad-3', label: 'nav.activity3' },
    { href: '#reflexion', label: 'nav.reflection' },
    { href: '#skills', label: 'nav.skills' },
    { href: '#contacto', label: 'nav.contact' },
]

function Header() {
    const [activeSection, setActiveSection] = useState('#sobre-mi')

    useEffect(() => {
        window.history.scrollRestoration = 'manual'
        window.history.replaceState(
            null,
            '',
            `${window.location.pathname}${window.location.search}#sobre-mi`
        )
        window.scrollTo({ top: 0, behavior: 'instant' })

        const sections = navItems.map((item) => document.querySelector(item.href))
        const intersectingSections = new Set<Element>()

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        intersectingSections.add(entry.target)
                    } else {
                        intersectingSections.delete(entry.target)
                    }
                })

                const visibleSections = sections.filter(
                    (section): section is Element => section !== null && intersectingSections.has(section)
                )
                if (visibleSections.length === 0) return

                const currentSection = visibleSections.reduce((current, section) =>
                    section.getBoundingClientRect().top > current.getBoundingClientRect().top ? section : current
                )
                setActiveSection(`#${currentSection.id}`)
            },
            {
                rootMargin: '-40% 0px -45% 0px',
                threshold: 0,
            }
        )

        sections.forEach((section) => {
            if (section) observer.observe(section)
        })

  

        return () => observer.disconnect()
    }, [])
    // 3. Creas la función para cambiar de idioma
        const { t, i18n } = useTranslation();
        const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };
    return (
        <header className="site-header">
            <a className="brand" href="#sobre-mi">
                <div className="brand-logo">
                    <DotLottieReact
                        src="https://lottie.host/24297145-5fd2-475a-9b89-1358f24bec5c/83Cw8DGa7T.lottie"
                        stateMachineId="StateMachine1"
                        loop
                        autoplay
                    />
                </div>
            </a>

            <nav className="nav-links" aria-label="Navegación principal">
                {navItems.map((item) => (
                    <a
                        key={item.href}
                        href={item.href}
                        className={activeSection === item.href ? 'active' : ''}
                        onClick={() => setActiveSection(item.href)}
                    >
                        {t(item.label)}
                    </a>
                ))}
            </nav>
            <div className="language-selector" style={{ display: 'flex', gap: '10px', marginLeft: '20px' }}>
                <button onClick={() => changeLanguage('es')} 
                style={{ opacity: i18n.language.startsWith('es') ? 1 : 0.5, cursor: 'pointer', background: 'none', border: 'none', color: '#fff' }} >ES</button>
                <button onClick={() => changeLanguage('en')} style={{ opacity: i18n.language.startsWith('en') ? 1 : 0.5, cursor: 'pointer', background: 'none', border: 'none', color: '#fff' }}>EN</button>
            </div>
        </header>
    )
}

export default Header

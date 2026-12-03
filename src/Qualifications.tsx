import { useTranslation } from 'react-i18next'
import './Qualifications.css'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

interface Qualification {
  id: string
  cnnc: string
  uc_code: string
  uc_name: string
  modules: Array<{
    code: string
    name: string
  }>
  jobs: string
}

const qualificationsES: Qualification[] = [
  {
    id: '1',
    cnnc: 'IFC155_3',
    uc_code: 'UC0223_3',
    uc_name: 'Configurar y explorar sistemas informáticos.',
    modules: [
      { code: '0483', name: 'Sistemas Informáticos' },
      { code: '0373', name: 'Lenguajes de Marcas' }
    ],
    jobs: 'Técnico/a en sistemas, Técnico/a en mantenimiento de aplicaciones.'
  },
  {
    id: '2',
    cnnc: 'IFC155_3',
    uc_code: 'UC0226_3',
    uc_name: 'Programar con lenguajes de orientación a objetos y herramientas de desarrollo.',
    modules: [
      { code: '0485', name: 'Programación' },
      { code: '0487', name: 'Entornos de Desarrollo' }
    ],
    jobs: 'Desarrollador/a de aplicaciones de propósito general, Programador/a de aplicaciones.'
  },
  {
    id: '3',
    cnnc: 'IFC155_3',
    uc_code: 'UC0224_3',
    uc_name: 'Configurar y gestionar sistemas de gestión de bases de datos.',
    modules: [
      { code: '0484', name: 'Bases de Datos' },
      { code: '0486', name: 'Acceso a Datos' }
    ],
    jobs: 'Gestor/a de bases de datos, Técnico/a en almacenamiento de datos.'
  },
  {
    id: '4',
    cnnc: 'IFC155_3',
    uc_code: 'UC0227_3',
    uc_name: 'Desarrollar componentes de software en entornos de interfaz gráfica y multimedia.',
    modules: [
      { code: '0488', name: 'Desarrollo de Interfaces' },
      { code: '0489', name: 'Programación Multimedia y Dispositivos Móviles' }
    ],
    jobs: 'Desarrollador/a de aplicaciones móviles, Diseñador/a de interfaces (UI/UX).'
  },
  {
    id: '5',
    cnnc: 'IFC155_3',
    uc_code: 'UC0225_3',
    uc_name: 'Integrar componentes en sistemas de gestión empresarial.',
    modules: [
      { code: '0490', name: 'Programación de Servicios y Procesos' }
    ],
    jobs: 'Desarrollador/a de sistemas ERP/CRM, Integrador/a de sistemas.'
  }
]

const qualificationsEN: Qualification[] = [
  {
    id: '1',
    cnnc: 'IFC155_3',
    uc_code: 'UC0223_3',
    uc_name: 'Configure and explore computing systems.',
    modules: [
      { code: '0483', name: 'Computing Systems' },
      { code: '0373', name: 'Markup Languages' }
    ],
    jobs: 'Computing Systems Technician, Application Maintenance Technician.'
  },
  {
    id: '2',
    cnnc: 'IFC155_3',
    uc_code: 'UC0226_3',
    uc_name: 'Program with object-oriented languages and development tools.',
    modules: [
      { code: '0485', name: 'Programming' },
      { code: '0487', name: 'Development Environments' }
    ],
    jobs: 'General Purpose Application Developer, Application Programmer.'
  },
  {
    id: '3',
    cnnc: 'IFC155_3',
    uc_code: 'UC0224_3',
    uc_name: 'Configure and manage database management systems.',
    modules: [
      { code: '0484', name: 'Databases' },
      { code: '0486', name: 'Data Access' }
    ],
    jobs: 'Database Administrator, Data Storage Technician.'
  },
  {
    id: '4',
    cnnc: 'IFC155_3',
    uc_code: 'UC0227_3',
    uc_name: 'Develop software components in graphical user interface and multimedia environments.',
    modules: [
      { code: '0488', name: 'Interface Development' },
      { code: '0489', name: 'Multimedia and Mobile Device Programming' }
    ],
    jobs: 'Mobile Application Developer, UI/UX Designer.'
  },
  {
    id: '5',
    cnnc: 'IFC155_3',
    uc_code: 'UC0225_3',
    uc_name: 'Integrate components in enterprise management systems.',
    modules: [
      { code: '0490', name: 'Service and Process Programming' }
    ],
    jobs: 'ERP/CRM Systems Developer, Systems Integrator.'
  }
]

function Qualifications() {
  const { t, i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const qualifications = i18n.language === 'en' ? qualificationsEN : qualificationsES
  const close = () => {
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <>
      <button
        ref={buttonRef}
        className="profile-open-button"
        type="button"
        onClick={() => setIsOpen(true)}
      >
        {t('qualifications.button')}
      </button>
      {isOpen && createPortal(
        <div
          className="profile-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close()
          }}
        >
          <section
            className="profile-modal qualifications-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="qualifications-modal-title"
          >
            <div className="profile-modal-header">
              <h3 id="qualifications-modal-title">{t('qualifications.title')}</h3>
              <button
                className="profile-close-button"
                type="button"
                onClick={close}
                aria-label={t('qualifications.close')}
                autoFocus
              >
                ×
              </button>
            </div>
            <div className="table-wrapper">
              <table className="qualifications-table">
                <thead>
                  <tr>
                    <th>{t('qualifications.table.cnnc')}</th>
                    <th>{t('qualifications.table.uc')}</th>
                    <th>{t('qualifications.table.modules')}</th>
                    <th>{t('qualifications.table.jobs')}</th>
                  </tr>
                </thead>
                <tbody>
                  {qualifications.map((qualification) => (
                    <tr key={qualification.id}>
                      <td className="cnnc-cell">{qualification.cnnc}</td>
                      <td className="uc-cell">
                        <strong>{qualification.uc_code}</strong>
                        <p>{qualification.uc_name}</p>
                      </td>
                      <td className="modules-cell">
                        <ul>
                          {qualification.modules.map((module) => (
                            <li key={module.code}>
                              <strong>{module.code}</strong> {module.name}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="jobs-cell">{qualification.jobs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>,
        document.body
      )}
    </>
  )
}

export default Qualifications

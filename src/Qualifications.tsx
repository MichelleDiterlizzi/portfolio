import { useTranslation } from 'react-i18next'
import './Qualifications.css'

interface Qualification {
  id: string
  cnnc: string
  uc: {
    code: string
    name: string
  }
  modules: Array<{
    code: string
    name: string
  }>
  jobs: string
}

const sampleQualifications: Qualification[] = [
  {
    id: '1',
    cnnc: 'IFC155_3',
    uc: {
      code: 'UC0223_3',
      name: 'Configurar y explorar sistemas informáticos.'
    },
    modules: [
      { code: '0483', name: 'Sistemas Informáticos' },
      { code: '0373', name: 'Lenguajes de Marcas' }
    ],
    jobs: 'Técnico/a en mantenimiento de aplicaciones.'
  },
  {
    id: '2',
    cnnc: 'IFC155_3',
    uc: {
      code: 'UC0226_3',
      name: 'Programar con lenguajes de orientación a objetos y herramientas de desarrollo.'
    },
    modules: [
      { code: '0485', name: 'Programación' },
      { code: '0487', name: 'Entornos de Desarrollo' }
    ],
    jobs: 'Desarrollador/a de aplicaciones de propósito general, Programador/a de aplicaciones.'
  },
  {
    id: '3',
    cnnc: 'IFC155_3',
    uc: {
      code: 'UC0224_3',
      name: 'Configurar y gestionar sistemas de gestión de bases de datos.'
    },
    modules: [
      { code: '0484', name: 'Bases de Datos' },
      { code: '0486', name: 'Acceso a Datos' }
    ],
    jobs: 'Gestor/a de bases de datos, Técnico/a en almacenamiento de datos.'
  },
  {
    id: '4',
    cnnc: 'IFC155_3',
    uc: {
      code: 'UC0227_3',
      name: 'Desarrollar componentes de software en entornos de interfaz gráfica y multimedia.'
    },
    modules: [
      { code: '0488', name: 'Desarrollo de Interfaces' },
      { code: '0489', name: 'Programación Multimedia y Dispositivos Móviles' }
    ],
    jobs: 'Desarrollador/a de aplicaciones móviles, Diseñador/a de interfaces (UI/UX).'
  },
  {
    id: '5',
    cnnc: 'IFC155_3',
    uc: {
      code: 'UC0225_3',
      name: 'Integrar componentes en sistemas de gestión empresarial.'
    },
    modules: [
      { code: '0490', name: 'Programación de Servicios y Procesos' }
    ],
    jobs: 'Desarrollador/a de sistemas ERP/CRM, Integrador/a de sistemas.'
  }
]

function Qualifications() {
  const { t } = useTranslation()

  return (
    <section className="qualifications-section">
      <div className="qualifications-container">
        <h2>{t('qualifications', 'Qualifications')}</h2>
        
        <div className="table-wrapper">
          <table className="qualifications-table">
            <thead>
              <tr>
                <th>{t('cnnc', 'Cualificación (CNCP)')}</th>
                <th>{t('uc', 'Unidad de Competencia (UC)')}</th>
                <th>{t('modules', 'Módulos Profesionales')}</th>
                <th>{t('jobs', 'Ocupaciones / Empleos Laborales')}</th>
              </tr>
            </thead>
            <tbody>
              {sampleQualifications.map((qualification) => (
                <tr key={qualification.id}>
                  <td className="cnnc-cell">{qualification.cnnc}</td>
                  <td className="uc-cell">
                    <strong>{qualification.uc.code}</strong>
                    <p>{qualification.uc.name}</p>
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
      </div>
    </section>
  )
}

export default Qualifications

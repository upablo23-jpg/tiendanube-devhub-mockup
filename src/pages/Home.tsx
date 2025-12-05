import { useNavigate } from 'react-router-dom'
import './Home.css'

export function Home() {
  const navigate = useNavigate()

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
            <span>Nueva experiencia de documentación</span>
          </div>
          
          <h1 className="hero-title">
            ¿Qué querés
            <span className="gradient-text"> construir hoy</span>?
          </h1>
          
          <p className="hero-subtitle">
            Te guiamos paso a paso para que desarrolles aplicaciones y temas 
            increíbles para el ecosistema Tiendanube.
          </p>
        </div>
      </section>

      {/* Jobs to be Done Cards */}
      <section className="jobs-section">
        <div className="jobs-grid">
          <button className="job-card job-card-app" onClick={() => navigate('/apps')}>
            <div className="job-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
            </div>
            <div className="job-card-content">
              <h2 className="job-card-title">Quiero crear una App</h2>
              <p className="job-card-desc">
                Integrá tus servicios con nuestra API, creá apps embebidas o externas 
                y llegá a miles de comercios.
              </p>
            </div>
            <div className="job-card-features">
              <span className="feature-tag">API REST</span>
              <span className="feature-tag">OAuth 2.0</span>
              <span className="feature-tag">Webhooks</span>
            </div>
            <div className="job-card-arrow">→</div>
          </button>

          <button className="job-card job-card-theme" onClick={() => navigate('/themes')}>
            <div className="job-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 19l7-7 3 3-7 7-3-3z"/>
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
                <path d="M2 2l7.586 7.586"/>
                <circle cx="11" cy="11" r="2"/>
              </svg>
            </div>
            <div className="job-card-content">
              <h2 className="job-card-title">Quiero crear un Theme</h2>
              <p className="job-card-desc">
                Diseñá experiencias únicas de ecommerce con nuestro motor de templates
                y publicá en el marketplace.
              </p>
            </div>
            <div className="job-card-features">
              <span className="feature-tag">Liquid</span>
              <span className="feature-tag">Responsive</span>
              <span className="feature-tag">Customizable</span>
            </div>
            <div className="job-card-arrow">→</div>
          </button>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="quick-links">
        <h3 className="section-title">Accesos rápidos</h3>
        
        <div className="links-grid">
          <a href="#" className="link-card">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
            <div>
              <span className="link-title">Referencia de API</span>
              <span className="link-desc">Endpoints, recursos y ejemplos</span>
            </div>
          </a>
          
          <a href="#" className="link-card">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            <div>
              <span className="link-title">Configuración</span>
              <span className="link-desc">Autenticación y credenciales</span>
            </div>
          </a>
          
          <a href="#" className="link-card">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
            </svg>
            <div>
              <span className="link-title">Templates de Apps</span>
              <span className="link-desc">Empezá con código listo</span>
            </div>
          </a>
        </div>
      </section>
    </div>
  )
}

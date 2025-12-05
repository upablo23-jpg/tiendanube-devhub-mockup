import { useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import './Guide.css'

const steps = [
  {
    id: 'intro',
    title: 'Introducción',
    description: 'Conocé los tipos de apps que podés crear',
  },
  {
    id: 'auth',
    title: 'Autenticación',
    description: 'Configurá OAuth 2.0 y obtené tu access token',
  },
  {
    id: 'first-call',
    title: 'Primera llamada',
    description: 'Hacé tu primera request a la API',
  },
  {
    id: 'webhooks',
    title: 'Webhooks',
    description: 'Escuchá eventos en tiempo real',
  },
]

function StepIntro() {
  const navigate = useNavigate()
  
  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 1 de 4</span>
        <h1 className="step-title">¿Qué tipo de app querés crear?</h1>
        <p className="step-description">
          En Tiendanube podés crear dos tipos de aplicaciones, cada una con sus ventajas.
        </p>
      </div>

      <div className="options-grid">
        <div className="option-card">
          <div className="option-icon embedded">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="16 18 22 12 16 6"/>
              <polyline points="8 6 2 12 8 18"/>
            </svg>
          </div>
          <h3 className="option-title">App Embebida</h3>
          <p className="option-desc">
            Se integra directamente en el panel de administración del comercio. 
            Ideal para funcionalidades que el merchant usa frecuentemente.
          </p>
          <ul className="option-features">
            <li>✓ Experiencia nativa en el admin</li>
            <li>✓ Acceso a Nexo SDK</li>
            <li>✓ Mayor engagement</li>
          </ul>
        </div>

        <div className="option-card">
          <div className="option-icon external">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </div>
          <h3 className="option-title">App Externa</h3>
          <p className="option-desc">
            Funciona de forma independiente, con su propia interfaz. 
            Perfecta para dashboards complejos o integraciones con otros servicios.
          </p>
          <ul className="option-features">
            <li>✓ Libertad total de diseño</li>
            <li>✓ Multi-tienda</li>
            <li>✓ Integración con terceros</li>
          </ul>
        </div>
      </div>

      <div className="step-actions">
        <button className="btn btn-primary" onClick={() => navigate('/apps/auth')}>
          Continuar con la autenticación
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

function StepAuth() {
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const authUrl = `https://www.tiendanube.com/apps/{app_id}/authorize`
  const tokenCode = `curl -X POST 'https://www.tiendanube.com/apps/authorize/token' \\
  -H 'Content-Type: application/x-www-form-urlencoded' \\
  -d 'client_id={app_id}' \\
  -d 'client_secret={app_secret}' \\
  -d 'grant_type=authorization_code' \\
  -d 'code={authorization_code}'`

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 2 de 4</span>
        <h1 className="step-title">Configurá la autenticación OAuth 2.0</h1>
        <p className="step-description">
          Tiendanube usa OAuth 2.0 para autorizar apps. Seguí estos pasos para obtener tu access token.
        </p>
      </div>

      <div className="auth-flow">
        <div className="flow-step">
          <div className="flow-number">1</div>
          <div className="flow-content">
            <h4 className="flow-title">Redirigí al usuario a autorizar</h4>
            <p className="flow-desc">El merchant debe autorizar tu app para acceder a su tienda.</p>
            <div className="code-block">
              <div className="code-header">
                <span>URL de autorización</span>
                <button className="copy-btn" onClick={() => copyCode(authUrl)}>
                  📋 {copied ? 'Copiado!' : 'Copiar'}
                </button>
              </div>
              <pre><code>{authUrl}</code></pre>
            </div>
          </div>
        </div>

        <div className="flow-step">
          <div className="flow-number">2</div>
          <div className="flow-content">
            <h4 className="flow-title">Intercambiá el código por un token</h4>
            <p className="flow-desc">Una vez autorizado, recibís un code que debés intercambiar por el access token.</p>
            <div className="code-block">
              <div className="code-header">
                <span>cURL</span>
                <button className="copy-btn" onClick={() => copyCode(tokenCode)}>
                  📋 {copied ? 'Copiado!' : 'Copiar'}
                </button>
              </div>
              <pre><code>{tokenCode}</code></pre>
            </div>
          </div>
        </div>

        <div className="flow-step">
          <div className="flow-number">3</div>
          <div className="flow-content">
            <h4 className="flow-title">Guardá el access token de forma segura</h4>
            <p className="flow-desc">
              El token no expira, pero debe almacenarse de forma segura. 
              Nunca lo expongas en el frontend.
            </p>
            <div className="warning-box">
              <span>🔒</span>
              <p>
                <strong>Importante:</strong> Almacená el token en variables de entorno 
                o un sistema de secrets management. Nunca en código.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="step-actions">
        <button className="btn btn-secondary" onClick={() => navigate('/apps')}>
          Anterior
        </button>
        <button className="btn btn-primary" onClick={() => navigate('/apps/first-call')}>
          Continuar
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

function StepFirstCall() {
  const navigate = useNavigate()

  const apiCode = `curl -X GET 'https://api.tiendanube.com/v1/{store_id}/products' \\
  -H 'Authentication: bearer {access_token}' \\
  -H 'User-Agent: MyApp (developer@example.com)'`

  const responseCode = `{
  "id": 12345,
  "name": {
    "es": "Remera Basic",
    "pt": "Camiseta Basic"
  },
  "price": "2500.00",
  "stock": 150,
  "variants": [...]
}`

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 3 de 4</span>
        <h1 className="step-title">Hacé tu primera llamada a la API</h1>
        <p className="step-description">
          Con tu access token listo, ya podés hacer requests a la API de Tiendanube.
        </p>
      </div>

      <div className="api-example">
        <div className="code-block large">
          <div className="code-header">
            <span>GET /products</span>
            <span className="method-tag get">GET</span>
          </div>
          <pre><code>{apiCode}</code></pre>
        </div>

        <div className="response-section">
          <h4 className="response-title">Respuesta</h4>
          <div className="code-block">
            <div className="code-header">
              <span>JSON</span>
              <span className="status-tag success">200 OK</span>
            </div>
            <pre><code>{responseCode}</code></pre>
          </div>
        </div>
      </div>

      <div className="resources-box">
        <h4 className="resources-title">Recursos disponibles</h4>
        <div className="resources-grid">
          {['Products', 'Orders', 'Customers', 'Categories', 'Coupons', 'Webhooks'].map(resource => (
            <a key={resource} href="#" className="resource-link">
              {resource}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </a>
          ))}
        </div>
      </div>

      <div className="step-actions">
        <button className="btn btn-secondary" onClick={() => navigate('/apps/auth')}>
          Anterior
        </button>
        <button className="btn btn-primary" onClick={() => navigate('/apps/webhooks')}>
          Continuar
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

function StepWebhooks() {
  const navigate = useNavigate()

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag success">Paso 4 de 4</span>
        <h1 className="step-title">Configurá webhooks para eventos en tiempo real</h1>
        <p className="step-description">
          Los webhooks te notifican cuando algo pasa en la tienda, sin necesidad de polling.
        </p>
      </div>

      <div className="webhooks-list">
        <h4 className="webhooks-title">Eventos disponibles</h4>
        <div className="events-grid">
          {[
            { event: 'order/created', desc: 'Nueva orden creada' },
            { event: 'order/paid', desc: 'Orden pagada' },
            { event: 'order/fulfilled', desc: 'Orden despachada' },
            { event: 'product/created', desc: 'Producto creado' },
            { event: 'product/updated', desc: 'Producto actualizado' },
            { event: 'app/uninstalled', desc: 'App desinstalada' },
          ].map(({ event, desc }) => (
            <div key={event} className="event-card">
              <code className="event-name">{event}</code>
              <span className="event-desc">{desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="completion-box">
        <span className="completion-icon">✅</span>
        <div className="completion-content">
          <h4>¡Felicitaciones!</h4>
          <p>Ya tenés todo lo necesario para empezar a desarrollar tu app.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Volver al inicio
        </button>
      </div>
    </div>
  )
}

export function AppGuide() {
  const location = useLocation()
  const currentPath = location.pathname.replace('/apps', '') || '/intro'
  
  const currentStepIndex = steps.findIndex(s => 
    currentPath === `/${s.id}` || (currentPath === '/' && s.id === 'intro')
  )

  return (
    <div className="guide-layout">
      <aside className="guide-sidebar">
        <div className="sidebar-header">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="16 18 22 12 16 6"/>
            <polyline points="8 6 2 12 8 18"/>
          </svg>
          <span className="sidebar-title">Crear una App</span>
        </div>
        
        <nav className="sidebar-nav">
          {steps.map((step, index) => {
            const isActive = index === currentStepIndex
            const isCompleted = index < currentStepIndex
            
            return (
              <a 
                key={step.id}
                href={`/apps/${step.id === 'intro' ? '' : step.id}`}
                className={`nav-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              >
                <div className="nav-indicator">
                  {isCompleted ? (
                    <span className="check-icon">✓</span>
                  ) : (
                    <span className="step-number">{index + 1}</span>
                  )}
                </div>
                <div className="nav-content">
                  <span className={`nav-title ${isActive ? 'active' : ''}`}>
                    {step.title}
                  </span>
                  <span className="nav-desc">{step.description}</span>
                </div>
              </a>
            )
          })}
        </nav>
      </aside>

      <main className="guide-main">
        <Routes>
          <Route path="/" element={<StepIntro />} />
          <Route path="/intro" element={<StepIntro />} />
          <Route path="/auth" element={<StepAuth />} />
          <Route path="/first-call" element={<StepFirstCall />} />
          <Route path="/webhooks" element={<StepWebhooks />} />
        </Routes>
      </main>
    </div>
  )
}

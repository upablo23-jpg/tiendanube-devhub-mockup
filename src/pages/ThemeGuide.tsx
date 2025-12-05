import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import './Guide.css'

const steps = [
  {
    id: 'intro',
    title: 'Introducción',
    description: 'Conocé la arquitectura de themes',
  },
  {
    id: 'structure',
    title: 'Estructura',
    description: 'Organizá tu proyecto correctamente',
  },
  {
    id: 'liquid',
    title: 'Liquid',
    description: 'Aprendé el lenguaje de templates',
  },
  {
    id: 'publish',
    title: 'Publicar',
    description: 'Llevá tu theme al marketplace',
  },
]

function StepIntro() {
  const navigate = useNavigate()
  
  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 1 de 4</span>
        <h1 className="step-title">Bienvenido al desarrollo de Themes</h1>
        <p className="step-description">
          Los themes de Tiendanube definen la apariencia y experiencia de una tienda online.
        </p>
      </div>

      <div className="intro-cards">
        <div className="intro-card">
          <div className="intro-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <line x1="3" y1="9" x2="21" y2="9"/>
              <line x1="9" y1="21" x2="9" y2="9"/>
            </svg>
          </div>
          <h4 className="intro-title">Motor Liquid</h4>
          <p className="intro-desc">
            Usamos Liquid como motor de templates, el mismo que usa Shopify. 
            Si ya lo conocés, te va a resultar familiar.
          </p>
        </div>

        <div className="intro-card">
          <div className="intro-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </div>
          <h4 className="intro-title">Personalizable</h4>
          <p className="intro-desc">
            Los merchants pueden personalizar colores, tipografías y secciones 
            sin tocar código.
          </p>
        </div>

        <div className="intro-card">
          <div className="intro-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h4 className="intro-title">Marketplace</h4>
          <p className="intro-desc">
            Publicá tu theme en nuestro marketplace y llegá a miles de 
            comercios en Latinoamérica.
          </p>
        </div>
      </div>

      <div className="step-actions">
        <button className="btn btn-primary" onClick={() => navigate('/themes/structure')}>
          Ver estructura de archivos
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

function StepStructure() {
  const navigate = useNavigate()

  const structure = `my-theme/
├── config/
│   └── settings.json       # Configuraciones del theme
├── layouts/
│   └── layout.html         # Layout principal
├── templates/
│   ├── home.html           # Página de inicio
│   ├── product.html        # Página de producto
│   ├── category.html       # Página de categoría
│   └── cart.html           # Carrito
├── snippets/
│   ├── header.html         # Header reutilizable
│   └── footer.html         # Footer reutilizable
├── assets/
│   ├── css/
│   └── js/
└── locales/
    ├── es.json
    └── pt.json`

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 2 de 4</span>
        <h1 className="step-title">Estructura de archivos</h1>
        <p className="step-description">
          Un theme de Tiendanube sigue una estructura específica. 
          Cada carpeta tiene un propósito definido.
        </p>
      </div>

      <div className="code-block large">
        <div className="code-header">
          <span>Estructura del proyecto</span>
        </div>
        <pre><code>{structure}</code></pre>
      </div>

      <div className="folders-explanation">
        <div className="folder-item">
          <code>/config</code>
          <span className="folder-desc">Define las opciones de personalización que el merchant puede modificar.</span>
        </div>
        <div className="folder-item">
          <code>/layouts</code>
          <span className="folder-desc">El layout principal que envuelve todas las páginas.</span>
        </div>
        <div className="folder-item">
          <code>/templates</code>
          <span className="folder-desc">Templates específicos para cada tipo de página.</span>
        </div>
        <div className="folder-item">
          <code>/snippets</code>
          <span className="folder-desc">Componentes reutilizables que podés incluir en cualquier template.</span>
        </div>
      </div>

      <div className="step-actions">
        <button className="btn btn-secondary" onClick={() => navigate('/themes')}>
          Anterior
        </button>
        <button className="btn btn-primary" onClick={() => navigate('/themes/liquid')}>
          Aprender Liquid
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

function StepLiquid() {
  const navigate = useNavigate()

  const outputExample = `{{ product.name }}
{{ product.price | money }}
{{ "welcome" | t }}`

  const logicExample = `{% if product.stock > 0 %}
  <button>Agregar al carrito</button>
{% else %}
  <span>Sin stock</span>
{% endif %}`

  const loopExample = `{% for product in products %}
  <div class="product-card">
    <h3>{{ product.name }}</h3>
    <p>{{ product.price | money }}</p>
  </div>
{% endfor %}`

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag">Paso 3 de 4</span>
        <h1 className="step-title">Introducción a Liquid</h1>
        <p className="step-description">
          Liquid es un lenguaje de templates creado por Shopify. 
          Te permite insertar datos dinámicos en tu HTML.
        </p>
      </div>

      <div className="liquid-examples">
        <div className="liquid-section">
          <h4 className="liquid-title">Salida de datos</h4>
          <p className="liquid-desc">Usá doble llave para mostrar valores y aplicar filtros.</p>
          <div className="code-block">
            <div className="code-header"><span>Liquid</span></div>
            <pre><code>{outputExample}</code></pre>
          </div>
        </div>

        <div className="liquid-section">
          <h4 className="liquid-title">Lógica condicional</h4>
          <p className="liquid-desc">Usá tags para controlar el flujo de tu template.</p>
          <div className="code-block">
            <div className="code-header"><span>Liquid</span></div>
            <pre><code>{logicExample}</code></pre>
          </div>
        </div>

        <div className="liquid-section">
          <h4 className="liquid-title">Loops</h4>
          <p className="liquid-desc">Iterá sobre colecciones de productos, categorías, etc.</p>
          <div className="code-block">
            <div className="code-header"><span>Liquid</span></div>
            <pre><code>{loopExample}</code></pre>
          </div>
        </div>
      </div>

      <div className="step-actions">
        <button className="btn btn-secondary" onClick={() => navigate('/themes/structure')}>
          Anterior
        </button>
        <button className="btn btn-primary" onClick={() => navigate('/themes/publish')}>
          Cómo publicar
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

function StepPublish() {
  const navigate = useNavigate()

  return (
    <div className="step-content">
      <div className="step-header">
        <span className="step-tag success">Paso 4 de 4</span>
        <h1 className="step-title">Publicá tu theme en el marketplace</h1>
        <p className="step-description">
          Una vez que tu theme está listo, podés enviarlo para revisión y publicarlo.
        </p>
      </div>

      <div className="publish-steps">
        <div className="publish-step">
          <div className="publish-number">1</div>
          <div>
            <h4 className="publish-title">Validá tu theme</h4>
            <p className="publish-desc">
              Asegurate de que cumple con las guidelines de diseño y rendimiento.
            </p>
          </div>
        </div>

        <div className="publish-step">
          <div className="publish-number">2</div>
          <div>
            <h4 className="publish-title">Completá la documentación</h4>
            <p className="publish-desc">
              Agregá screenshots, descripción y features destacados.
            </p>
          </div>
        </div>

        <div className="publish-step">
          <div className="publish-number">3</div>
          <div>
            <h4 className="publish-title">Enviá a revisión</h4>
            <p className="publish-desc">
              Nuestro equipo revisará tu theme en 5-7 días hábiles.
            </p>
          </div>
        </div>

        <div className="publish-step">
          <div className="publish-number">4</div>
          <div>
            <h4 className="publish-title">¡Publicado!</h4>
            <p className="publish-desc">
              Tu theme estará disponible para miles de comercios.
            </p>
          </div>
        </div>
      </div>

      <div className="completion-box">
        <span className="completion-icon">✅</span>
        <div className="completion-content">
          <h4>¡Felicitaciones!</h4>
          <p>Ya conocés los fundamentos para crear themes en Tiendanube.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Volver al inicio
        </button>
      </div>
    </div>
  )
}

export function ThemeGuide() {
  const location = useLocation()
  const currentPath = location.pathname.replace('/themes', '') || '/intro'
  
  const currentStepIndex = steps.findIndex(s => 
    currentPath === `/${s.id}` || (currentPath === '/' && s.id === 'intro')
  )

  return (
    <div className="guide-layout">
      <aside className="guide-sidebar">
        <div className="sidebar-header">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="13.5" cy="6.5" r="2.5"/>
            <circle cx="19" cy="17" r="2"/>
            <circle cx="6" cy="12" r="3"/>
          </svg>
          <span className="sidebar-title">Crear un Theme</span>
        </div>
        
        <nav className="sidebar-nav">
          {steps.map((step, index) => {
            const isActive = index === currentStepIndex
            const isCompleted = index < currentStepIndex
            
            return (
              <a 
                key={step.id}
                href={`/themes/${step.id === 'intro' ? '' : step.id}`}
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
          <Route path="/structure" element={<StepStructure />} />
          <Route path="/liquid" element={<StepLiquid />} />
          <Route path="/publish" element={<StepPublish />} />
        </Routes>
      </main>
    </div>
  )
}

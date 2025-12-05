import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Layout.css'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const isHome = location.pathname === '/'
  
  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">
            <div className="logo-icon">
              {/* Logo Tiendanube simplificado */}
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#2C6ECB"/>
                <path d="M8 16C8 16 10 12 16 12C22 12 24 16 24 16" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                <circle cx="12" cy="18" r="2" fill="white"/>
                <circle cx="20" cy="18" r="2" fill="white"/>
              </svg>
            </div>
            <span className="logo-text">DevHub</span>
            <span className="logo-badge">Beta</span>
          </Link>
          
          {!isHome && (
            <Link to="/" className="back-home">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
              <span>Volver al inicio</span>
            </Link>
          )}
          
          <nav className="nav">
            <a href="https://dev.nuvemshop.com.br/" target="_blank" rel="noopener noreferrer" className="nav-link">
              Docs actuales
            </a>
            <a href="https://github.com/tiendanube" target="_blank" rel="noopener noreferrer" className="nav-link">
              GitHub
            </a>
          </nav>
        </div>
      </header>
      
      <main className="main">
        {children}
      </main>
      
      <footer className="footer">
        <div className="footer-content">
          <span className="footer-text">
            Tiendanube DevHub © 2024 • Construido con
          </span>
          <a href="https://nimbus.nuvemshop.com.br" target="_blank" rel="noopener noreferrer" className="footer-link">
            Nimbus Design System
          </a>
        </div>
      </footer>
    </div>
  )
}

import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import { useState, useEffect } from 'react'

// Анимированный компонент навигации
function Navigation() {
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { path: '/register', label: 'Регистрация', icon: '📝' },
    { path: '/login', label: 'Вход', icon: '🔐' },
    { path: '/dashboard', label: 'Ресурсы', icon: '📊' }
  ]

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      padding: '20px 0',
      background: isScrolled ? 'rgba(15, 23, 42, 0.95)' : 'transparent',
      backdropFilter: 'blur(10px)',
      borderBottom: isScrolled ? '1px solid rgba(56, 189, 248, 0.1)' : 'none',
      zIndex: 1000,
      transition: 'all 0.3s ease'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '30px'
      }}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              color: location.pathname === item.path ? '#38bdf8' : '#94a3b8',
              textDecoration: 'none',
              padding: '12px 24px',
              borderRadius: '12px',
              background: location.pathname === item.path ? 
                'linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(56, 189, 248, 0.05))' : 'transparent',
              border: location.pathname === item.path ? 
                '1px solid rgba(56, 189, 248, 0.3)' : '1px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '16px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              transform: location.pathname === item.path ? 'translateY(-2px)' : 'none',
              boxShadow: location.pathname === item.path ? 
                '0 8px 25px rgba(56, 189, 248, 0.15)' : 'none'
            }}
            onMouseEnter={(e) => {
              if (location.pathname !== e.target.pathname) {
                e.target.style.background = 'rgba(56, 189, 248, 0.05)'
                e.target.style.border = '1px solid rgba(56, 189, 248, 0.2)'
                e.target.style.transform = 'translateY(-2px)'
              }
            }}
            onMouseLeave={(e) => {
              if (location.pathname !== e.target.pathname) {
                e.target.style.background = 'transparent'
                e.target.style.border = '1px solid transparent'
                e.target.style.transform = 'translateY(0)'
              }
            }}
          >
            <span style={{ fontSize: '18px' }}>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}

// Компонент Hero секции для главной страницы
function HeroSection() {
  return (
    <div style={{
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      background: 'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.1) 0%, transparent 50%)'
    }}>
      <div style={{ maxWidth: '800px', padding: '0 20px' }}>
        <div style={{
          fontSize: '80px',
          marginBottom: '20px',
          background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          filter: 'drop-shadow(0 4px 8px rgba(56, 189, 248, 0.3))'
        }}>
          👋
        </div>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #ffffff, #38bdf8)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          marginBottom: '24px',
          lineHeight: '1.2'
        }}>
          Добро пожаловать
        </h1>
        <p style={{
          fontSize: '1.25rem',
          color: '#94a3b8',
          marginBottom: '40px',
          lineHeight: '1.6'
        }}>
          Используйте меню выше, чтобы перейти к регистрации, входу или списку ресурсов. 
          Начните ваше путешествие с нами сегодня!
        </p>
        <div style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          {[
            { icon: '⚡', text: 'Быстро' },
            { icon: '🔒', text: 'Безопасно' },
            { icon: '🎯', text: 'Удобно' }
          ].map((feature, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
              background: 'rgba(56, 189, 248, 0.1)',
              borderRadius: '20px',
              border: '1px solid rgba(56, 189, 248, 0.2)'
            }}>
              <span style={{ fontSize: '20px' }}>{feature.icon}</span>
              <span style={{ color: '#38bdf8', fontWeight: '600' }}>{feature.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Floating particles background
function FloatingParticles() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 0
    }}>
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            background: `rgba(56, 189, 248, ${Math.random() * 0.3 + 0.1})`,
            borderRadius: '50%',
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `float ${Math.random() * 20 + 10}s infinite ease-in-out`,
            animationDelay: `${Math.random() * 5}s`
          }}
        />
      ))}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
        minHeight: '100vh',
        color: 'white',
        fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        position: 'relative',
        overflow: 'hidden'
      }}>
        <FloatingParticles />
        <Navigation />
        
        <main style={{ position: 'relative', zIndex: 1 }}>
          <Routes>
            <Route path="/" element={<HeroSection />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>

        {/* Глобальные стили для анимаций */}
        <style>{`
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
          }
          
          * {
            box-sizing: border-box;
          }
          
          body {
            margin: 0;
            padding: 0;
            background: #0f172a;
          }
          
          /* Плавная прокрутка */
          html {
            scroll-behavior: smooth;
          }
          
          /* Стили для скроллбара */
          ::-webkit-scrollbar {
            width: 8px;
          }
          
          ::-webkit-scrollbar-track {
            background: #1e293b;
          }
          
          ::-webkit-scrollbar-thumb {
            background: #38bdf8;
            border-radius: 4px;
          }
          
          ::-webkit-scrollbar-thumb:hover {
            background: #0ea5e9;
          }
        `}</style>
      </div>
    </BrowserRouter>
  )
}
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';

const services = [
  { label: 'Генеральная уборка', href: '/generalnaya-uborka' },
  { label: 'Поддерживающая уборка', href: '/podderzhivayushchaya-uborka' },
  { label: 'Уборка после ремонта', href: '/uborka-posle-remonta' },
  { label: 'Химчистка мебели', href: '/himchistka-mebeli' },
  { label: 'Мытьё окон', href: '/myte-okon' },
  { label: 'Коммерческая уборка', href: '/kommercheskaya-uborka' },
  { label: 'Уборка после пожара', href: '/uborka-posle-pozara' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: scrolled ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)',
        boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.08)' : 'none',
        borderBottom: scrolled ? 'none' : '1px solid rgba(0,0,0,0.05)',
        backdropFilter: 'blur(12px)',
        transition: 'all 0.3s ease',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: '#DC2626',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M7.5 12C7.5 9.51 9.51 7.5 12 7.5C14.49 7.5 16.5 9.51 16.5 12C16.5 14.49 14.49 16.5 12 16.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M13.5 13.5L16.5 16.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 18, color: '#1C2B3A', lineHeight: 1.1 }}>Ультра</div>
              <div style={{ fontWeight: 700, fontSize: 11, color: '#DC2626', lineHeight: 1.1, letterSpacing: '0.1em' }}>КЛИНИНГ</div>
            </div>
          </Link>

          <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hidden lg:flex">
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '8px 12px',
                  borderRadius: 8,
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  color: '#1C2B3A',
                  fontWeight: 600,
                  fontSize: 15,
                  transition: '0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#DC2626')}
                onMouseLeave={e => (e.currentTarget.style.color = '#1C2B3A')}
              >
                Услуги <ChevronDown size={16} style={{ transform: servicesOpen ? 'rotate(180deg)' : '', transition: '0.2s' }} />
              </button>
              {servicesOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    marginTop: 8,
                    background: '#fff',
                    borderRadius: 16,
                    boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                    padding: '12px 0',
                    minWidth: 280,
                    zIndex: 100,
                    border: '1px solid rgba(0,0,0,0.05)',
                  }}
                >
                  {services.map(s => (
                    <Link
                      key={s.href}
                      to={s.href}
                      style={{
                        display: 'block',
                        padding: '12px 24px',
                        textDecoration: 'none',
                        color: '#1C2B3A',
                        fontSize: 14,
                        fontWeight: 500,
                        transition: '0.2s',
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = '#F9FAFB';
                        e.currentTarget.style.color = '#DC2626';
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = 'none';
                        e.currentTarget.style.color = '#1C2B3A';
                      }}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: 'О нас', href: '/#why-us' },
              { label: 'Отзывы', href: '/#reviews' },
              { label: 'Контакты', href: '/#contacts' },
            ].map(link => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  textDecoration: 'none',
                  color: '#1C2B3A',
                  fontWeight: 600,
                  fontSize: 15,
                  transition: '0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#DC2626')}
                onMouseLeave={e => (e.currentTarget.style.color = '#1C2B3A')}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <a
              href="tel:+79181402706"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: 10,
                background: '#F9FAFB',
                color: '#DC2626',
                textDecoration: 'none',
              }}
              className="md:hidden"
            >
              <Phone size={20} fill="currentColor" />
            </a>

            <a
              href="tel:+79181402706"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                textDecoration: 'none',
                color: '#1C2B3A',
                fontWeight: 700,
                fontSize: 16,
              }}
              className="hidden md:flex"
            >
              <div style={{ color: '#DC2626' }}><Phone size={18} fill="currentColor" /></div>
              +7 (918) 140-27-06
            </a>
            <a
              href="#calc"
              style={{
                padding: '10px 18px',
                borderRadius: 12,
                background: '#DC2626',
                color: '#fff',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: 14,
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 12px rgba(220, 38, 38, 0.2)',
                transition: '0.2s',
              }}
              className="hidden sm:block"
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-1px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
            >
              Рассчитать цену
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: '#1C2B3A',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                width: 40,
                height: 40,
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              className="lg:hidden"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: '#fff',
            borderTop: '1px solid rgba(0,0,0,0.05)',
            padding: '24px 20px 32px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
            maxHeight: 'calc(100vh - 72px)',
            overflowY: 'auto',
          }}
          className="lg:hidden"
        >
          <div style={{ marginBottom: 24 }}>
            <a
              href="tel:+79181402706"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                textDecoration: 'none',
                color: '#1C2B3A',
                fontWeight: 800,
                fontSize: 20,
                marginBottom: 8,
              }}
            >
              <div style={{ color: '#DC2626' }}><Phone size={22} fill="currentColor" /></div>
              +7 (918) 140-27-06
            </a>
            <p style={{ fontSize: 14, color: '#64748B', fontWeight: 500 }}>Круглосуточно · Без выходных</p>
          </div>

          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 12, color: '#94A3B8', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Наши услуги</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 4 }}>
              {services.map(s => (
                <Link
                  key={s.href}
                  to={s.href}
                  style={{
                    display: 'block',
                    padding: '12px 16px',
                    textDecoration: 'none',
                    color: '#1C2B3A',
                    fontSize: 16,
                    fontWeight: 600,
                    borderRadius: 12,
                    background: '#F8FAFC',
                  }}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'О нас', href: '/#why-us' },
              { label: 'Отзывы', href: '/#reviews' },
              { label: 'Контакты', href: '/#contacts' },
            ].map(link => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  display: 'block',
                  padding: '14px 16px',
                  textDecoration: 'none',
                  color: '#1C2B3A',
                  fontSize: 16,
                  fontWeight: 600,
                  borderRadius: 12,
                  border: '1px solid #E2E8F0',
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#calc"
            style={{
              display: 'block',
              marginTop: 24,
              padding: '16px',
              borderRadius: 14,
              background: '#DC2626',
              color: '#fff',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 16,
              textAlign: 'center',
              boxShadow: '0 8px 20px rgba(220, 38, 38, 0.2)',
            }}
          >
            Рассчитать стоимость
          </a>
        </div>
      )}
    </header>
  );
}

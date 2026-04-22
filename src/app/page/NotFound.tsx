import { Link } from 'react-router';
import { Home, Phone } from 'lucide-react';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px',
        paddingTop: 148,
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: 500 }}>
        <div style={{ fontSize: 80, marginBottom: 16 }}>🧹</div>
        <h1 style={{ fontSize: 48, fontWeight: 900, color: '#1C2B3A', marginBottom: 8 }}>404</h1>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1C2B3A', marginBottom: 16 }}>
          Страница не найдена
        </h2>
        <p style={{ fontSize: 16, color: '#64748B', lineHeight: 1.6, marginBottom: 32 }}>
          Похоже, мы убрали эту страницу слишком чисто. Вернитесь на главную!
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '16px 32px',
              borderRadius: 14,
              background: '#DC2626',
              color: '#fff',
              textDecoration: 'none',
              fontWeight: 800,
              fontSize: 16,
              boxShadow: '0 8px 20px rgba(220, 38, 38, 0.3)',
              transition: '0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
          >
            <Home size={18} />
            На главную
          </Link>
          <a
            href="tel:+79181402706"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '16px 32px',
              borderRadius: 14,
              border: '2px solid #F1F5F9',
              color: '#1C2B3A',
              textDecoration: 'none',
              fontWeight: 800,
              fontSize: 16,
              transition: '0.2s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#DC2626';
              e.currentTarget.style.color = '#DC2626';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#F1F5F9';
              e.currentTarget.style.color = '#1C2B3A';
            }}
          >
            <Phone size={18} fill="currentColor" />
            Позвонить
          </a>
        </div>
      </div>
    </div>
  );
}

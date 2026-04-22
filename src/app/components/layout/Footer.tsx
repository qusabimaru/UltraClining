import { Link } from 'react-router';
import { Phone, MapPin, Clock, Mail, Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacts" style={{ background: '#1C2B3A', color: '#fff', paddingTop: 80, paddingBottom: 40 }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 60, marginBottom: 80 }}>
          {/* Logo + about */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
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
                  <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="white" strokeWidth="2"/>
                  <path d="M7.5 12C7.5 9.51 9.51 7.5 12 7.5C14.49 7.5 16.5 9.51 16.5 12C16.5 14.49 14.49 16.5 12 16.5" stroke="white" strokeWidth="2"/>
                  <path d="M13.5 13.5L16.5 16.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 900, fontSize: 18, lineHeight: 1.1 }}>Ультра</div>
                <div style={{ fontWeight: 700, fontSize: 12, color: '#DC2626', lineHeight: 1.1, letterSpacing: '0.1em' }}>КЛИНИНГ</div>
              </div>
            </div>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(255,255,255,0.6)', marginBottom: 32 }}>
              Профессиональная клининговая компания в Краснодаре. Делаем мир чище, а вашу жизнь — проще. Работаем 24/7.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { icon: <MessageCircle size={20} />, href: 'https://wa.me/79181402706', bg: '#25D366' },
                { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>, href: 'https://t.me/ultracleankrd', bg: '#0088cc' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    color: '#fff',
                    transition: '0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = social.bg;
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontWeight: 800, fontSize: 16, marginBottom: 24, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Услуги</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Генеральная уборка', href: '/generalnaya-uborka' },
                { label: 'Поддерживающая уборка', href: '/podderzhivayushchaya-uborka' },
                { label: 'Уборка после ремонта', href: '/uborka-posle-remonta' },
                { label: 'Химчистка мебели', href: '/himchistka-mebeli' },
                { label: 'Мытьё окон', href: '/myte-okon' },
                { label: 'Коммерческая уборка', href: '/kommercheskaya-uborka' },
              ].map(s => (
                <Link
                  key={s.href}
                  to={s.href}
                  style={{
                    textDecoration: 'none',
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: 15,
                    fontWeight: 500,
                    transition: '0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#DC2626')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contacts */}
          <div>
            <h4 style={{ fontWeight: 800, fontSize: 16, marginBottom: 24, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Контакты</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <a
                href="tel:+79181402706"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  textDecoration: 'none',
                  color: '#fff',
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                <Phone size={20} color="#DC2626" fill="#DC2626" />
                +7 (918) 140-27-06
              </a>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, color: 'rgba(255,255,255,0.6)', fontSize: 15 }}>
                <MapPin size={20} color="#DC2626" style={{ flexShrink: 0 }} />
                <span>г. Краснодар, <br />ул. Северная, 320</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'rgba(255,255,255,0.6)', fontSize: 15 }}>
                <Clock size={20} color="#DC2626" />
                <span>Круглосуточно 24/7</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            paddingTop: 32,
            borderTop: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 20,
            fontSize: 14,
            color: 'rgba(255,255,255,0.4)',
          }}
        >
          <div>© {currentYear} ООО «Ультра Клининг». Все права защищены.</div>
          <div style={{ display: 'flex', gap: 24 }}>
            <Link to="#" style={{ color: 'inherit', textDecoration: 'none' }}>Политика конфиденциальности</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

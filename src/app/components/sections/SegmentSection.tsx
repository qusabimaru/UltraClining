import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Home, Building2, Hammer, Zap, ArrowRight } from 'lucide-react';

const segments = [
  {
    icon: <Home size={32} />,
    title: 'Уборка квартиры',
    desc: 'Генеральная или поддерживающая уборка вашей квартиры',
    price: 'от 100 ₽/м²',
    href: '/generalnaya-uborka',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V16H9V21H4C3.45 21 3 20.55 3 20V9.5Z"/><path d="M9 21V16H15V21"/></svg>,
    title: 'Уборка дома',
    desc: 'Комплексная уборка загородного дома или коттеджа',
    price: 'от 150 ₽/м²',
    href: '/generalnaya-uborka',
  },
  {
    icon: <Hammer size={32} />,
    title: 'После ремонта',
    desc: 'Уберём строительную пыль, цемент и следы ремонта',
    price: 'от 200 ₽/м²',
    href: '/uborka-posle-remonta',
  },
  {
    icon: <Building2 size={32} />,
    title: 'Коммерческая',
    desc: 'Офисы, склады, магазины — договор и закрывающие документы',
    price: 'от 180 ₽/м²',
    href: '/kommercheskaya-uborka',
  },
  {
    icon: <Zap size={32} />,
    title: 'Срочная уборка',
    desc: 'Нужно срочно? Выедем к вам в течение 2 часов',
    price: 'Выезд за 2 часа',
    href: '/generalnaya-uborka',
    isSpecial: true,
  },
];

export default function SegmentSection() {
  return (
    <section style={{ background: '#F9FAFB', padding: '80px 0' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#1C2B3A', marginBottom: 16, letterSpacing: '-0.02em' }}>
            Выберите свою <span style={{ color: '#DC2626' }}>ситуацию</span>
          </h2>
          <p style={{ fontSize: 'clamp(16px, 2vw, 18px)', color: '#64748B', maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
            Расскажите нам о задаче — подберём оптимальное решение и рассчитаем точную стоимость
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24,
          }}
        >
          {segments.map((seg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to={seg.href}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  background: seg.isSpecial ? '#1C2B3A' : '#fff',
                  borderRadius: 24,
                  padding: '32px',
                  textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  border: '1px solid rgba(0,0,0,0.05)',
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
                  if (!seg.isSpecial) e.currentTarget.style.borderColor = '#DC2626';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
                  e.currentTarget.style.borderColor = 'rgba(0,0,0,0.05)';
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    background: seg.isSpecial ? '#DC2626' : '#F9FAFB',
                    color: seg.isSpecial ? '#fff' : '#DC2626',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 24,
                  }}
                >
                  {seg.icon}
                </div>

                <h3 style={{ fontSize: 22, fontWeight: 800, color: seg.isSpecial ? '#fff' : '#1C2B3A', marginBottom: 12 }}>
                  {seg.title}
                </h3>
                <p style={{ fontSize: 15, color: seg.isSpecial ? 'rgba(255,255,255,0.7)' : '#64748B', lineHeight: 1.6, marginBottom: 24, flexGrow: 1 }}>
                  {seg.desc}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                  <span style={{ fontSize: 18, fontWeight: 800, color: seg.isSpecial ? '#fff' : '#DC2626' }}>
                    {seg.price}
                  </span>
                  <div style={{ color: seg.isSpecial ? '#DC2626' : '#1C2B3A' }}>
                    <ArrowRight size={20} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

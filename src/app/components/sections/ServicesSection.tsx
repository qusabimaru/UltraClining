import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: 'Генеральная уборка',
    desc: 'Полная уборка всего жилья: от потолков до плинтусов. Идеально после зимы, перед праздниками или для смены арендаторов.',
    price: 'от 150 ₽/м²',
    time: 'от 3 часов',
    href: '/generalnaya-uborka',
    icon: '🏠',
  },
  {
    title: 'Поддерживающая уборка',
    desc: 'Регулярное поддержание чистоты в вашем доме. Пылесос, влажная уборка, санузел, кухня — всё по чек-листу.',
    price: 'от 100 ₽/м²',
    time: 'от 1.5 часов',
    href: '/podderzhivayushchaya-uborka',
    icon: '✨',
  },
  {
    title: 'Уборка после ремонта',
    desc: 'Удаляем строительную пыль, цемент, шпаклёвку, краску. Ваш дом будет готов к заселению.',
    price: 'от 200 ₽/м²',
    time: 'от 1 дня',
    href: '/uborka-posle-remonta',
    icon: '🔨',
  },
  {
    title: 'Химчистка мебели',
    desc: 'Профессиональная чистка диванов, кресел, матрасов, стульев. Удаляем пятна, запахи, аллергены.',
    price: 'от 1 500 ₽/шт',
    time: 'от 2 часов',
    href: '/himchistka-mebeli',
    icon: '🛋️',
  },
  {
    title: 'Мытьё окон',
    desc: 'Чистые окна внутри и снаружи без разводов. Работаем на любых этажах с соблюдением техники безопасности.',
    price: 'от 400 ₽/створка',
    time: 'от 1 часа',
    href: '/myte-okon',
    icon: '🪟',
  },
  {
    title: 'Коммерческая уборка',
    desc: 'Офисы, торговые площади, склады. Регулярное обслуживание с договором и закрывающими документами для юрлиц.',
    price: 'от 180 ₽/м²',
    time: 'По графику',
    href: '/kommercheskaya-uborka',
    icon: '🏢',
  },
];

export default function ServicesSection() {
  return (
    <section style={{ background: '#fff', padding: '80px 0' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <span
            style={{
              display: 'inline-block',
              background: '#FEE2E2',
              color: '#DC2626',
              borderRadius: 40,
              padding: '6px 18px',
              fontSize: 14,
              fontWeight: 800,
              marginBottom: 16,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            Наши услуги
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#1C2B3A', marginBottom: 16, letterSpacing: '-0.02em' }}>
            Профессиональный <span style={{ color: '#DC2626' }}>клининг</span>
          </h2>
          <p style={{ fontSize: 'clamp(16px, 2vw, 18px)', color: '#64748B', maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
            Обеспечим идеальную чистоту и свежесть в вашем помещении с использованием профессионального оборудования и эко-химии
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 24,
          }}
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div
                style={{
                  background: '#fff',
                  borderRadius: 24,
                  padding: '32px',
                  border: '1px solid #F1F5F9',
                  transition: 'all 0.3s ease',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#DC2626';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.06)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#F1F5F9';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: 48, marginBottom: 24 }}>{service.icon}</div>
                
                <h3 style={{ fontSize: 24, fontWeight: 800, color: '#1C2B3A', marginBottom: 12 }}>
                  {service.title}
                </h3>
                
                <p style={{ fontSize: 16, color: '#64748B', lineHeight: 1.6, marginBottom: 24, flexGrow: 1 }}>
                  {service.desc}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#F8FAFC', padding: '6px 12px', borderRadius: 10 }}>
                    <Clock size={16} color="#DC2626" />
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#475569' }}>{service.time}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#F8FAFC', padding: '6px 12px', borderRadius: 10 }}>
                    <CheckCircle2 size={16} color="#DC2626" />
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#475569' }}>Гарантия</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 24, borderTop: '1px solid #F1F5F9' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase' }}>Стоимость</span>
                    <span style={{ fontSize: 20, fontWeight: 900, color: '#1C2B3A' }}>{service.price}</span>
                  </div>
                  
                  <Link
                    to={service.href}
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: '#DC2626',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'transform 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  >
                    <ArrowRight size={22} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

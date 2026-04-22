import { motion } from 'motion/react';
import { ShieldCheck, Leaf, Clock, Star, FileText, CreditCard } from 'lucide-react';

const features = [
  {
    icon: <Leaf size={32} />,
    title: 'Эко-химия',
    desc: 'Безопасно для детей, домашних животных и аллергиков. Используем только сертифицированные средства.',
  },
  {
    icon: <Star size={32} />,
    title: 'Рейтинг 5.0',
    desc: '93 реальных отзыва на Google Maps. Мы дорожим своей репутацией и каждым клиентом.',
  },
  {
    icon: <Clock size={32} />,
    title: 'Круглосуточно',
    desc: 'Работаем 24/7 без выходных. Срочный выезд по Краснодару в течение 2 часов.',
  },
  {
    icon: <FileText size={32} />,
    title: 'Работа по чек-листу',
    desc: 'Строгий контроль качества. Ни одна деталь не останется без внимания наших клинеров.',
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'Гарантия',
    desc: 'Если результат вас не устроит — мы вернёмся и всё исправим совершенно бесплатно.',
  },
  {
    icon: <CreditCard size={32} />,
    title: 'Удобная оплата',
    desc: 'Наличные, карты, СБП. Для юрлиц — работа по договору с закрывающими документами.',
  },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" style={{ background: '#fff', padding: '100px 0' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 60, alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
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
              Почему мы
            </span>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#1C2B3A', marginBottom: 24, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Ваш комфорт — <br /><span style={{ color: '#DC2626' }}>наша главная цель</span>
            </h2>
            <p style={{ fontSize: 18, color: '#64748B', lineHeight: 1.6, marginBottom: 40 }}>
              «Ультра Клининг» — это не просто уборка, это профессиональный подход к созданию уюта в вашем доме или офисе. Мы берем на себя все хлопоты, чтобы вы могли наслаждаться свободным временем.
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32 }}>
              <div>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#DC2626', marginBottom: 4 }}>5.0</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1C2B3A' }}>Рейтинг Google</div>
              </div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#DC2626', marginBottom: 4 }}>1000+</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1C2B3A' }}>Уборок в год</div>
              </div>
            </div>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  padding: '32px',
                  borderRadius: 24,
                  background: '#F8FAFC',
                  border: '1px solid #F1F5F9',
                  transition: '0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#fff';
                  e.currentTarget.style.borderColor = '#DC2626';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = '#F8FAFC';
                  e.currentTarget.style.borderColor = '#F1F5F9';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ color: '#DC2626', marginBottom: 20 }}>{f.icon}</div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#1C2B3A', marginBottom: 12 }}>{f.title}</h4>
                <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.6 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

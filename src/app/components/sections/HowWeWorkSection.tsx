import { motion } from 'motion/react';

const steps = [
  {
    num: '01',
    icon: '📝',
    title: 'Заявка',
    desc: 'Звонок, WhatsApp или форма на сайте — принимаем круглосуточно',
  },
  {
    num: '02',
    icon: '💬',
    title: 'Расчёт',
    desc: 'Менеджер уточняет детали, называет цену и согласует время',
  },
  {
    num: '03',
    icon: '🚗',
    title: 'Выезд',
    desc: 'Команда приезжает вовремя со всем оборудованием и химией',
  },
  {
    num: '04',
    icon: '🧹',
    title: 'Уборка',
    desc: 'Работаем строго по чек-листу, используем эко-химию',
  },
  {
    num: '05',
    icon: '✅',
    title: 'Приёмка',
    desc: 'Проверяем результат вместе. Исправим на месте, если нужно',
  },
];

export default function HowWeWorkSection() {
  return (
    <section style={{ background: '#F9FAFB', padding: '80px 0' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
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
            Процесс работы
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#1C2B3A', marginBottom: 16, letterSpacing: '-0.02em' }}>
            5 шагов до идеальной <span style={{ color: '#DC2626' }}>чистоты</span>
          </h2>
          <p style={{ fontSize: 'clamp(16px, 2vw, 18px)', color: '#64748B', maxWidth: 500, margin: '0 auto', lineHeight: 1.6 }}>
            Прозрачный процесс без лишних хлопот — от вашей заявки до блестящего результата
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 24,
            position: 'relative',
          }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: '#fff',
                borderRadius: 24,
                padding: '32px',
                border: '1px solid #F1F5F9',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -12,
                  left: 32,
                  background: '#DC2626',
                  color: '#fff',
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 800,
                  boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)',
                }}
              >
                {step.num}
              </div>

              <div style={{ fontSize: 40, marginBottom: 20 }}>{step.icon}</div>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: '#1C2B3A', marginBottom: 12 }}>{step.title}</h3>
              <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.6 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

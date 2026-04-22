import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'Сколько стоит уборка квартиры?',
    a: 'Стоимость зависит от площади, типа уборки и дополнительных услуг. Поддерживающая уборка — от 100 ₽/м², генеральная — от 150 ₽/м², после ремонта — от 200 ₽/м². Для точного расчёта воспользуйтесь нашим калькулятором на сайте или позвоните менеджеру.',
  },
  {
    q: 'Как быстро вы можете приехать?',
    a: 'Принимаем заявки круглосуточно. Срочный выезд — в течение 2 часов по Краснодару. Плановая уборка — в любое удобное для вас время, которое мы согласуем заранее.',
  },
  {
    q: 'Вы используете безопасную химию?',
    a: 'Да, мы работаем только с профессиональной сертифицированной эко-химией. Все средства безопасны для детей, домашних животных и аллергиков. По запросу предоставляем сертификаты на используемые препараты.',
  },
  {
    q: 'Нужно ли быть дома во время уборки?',
    a: 'Не обязательно. Многие наши клиенты оставляют ключ или код от замка и уходят по делам. Всем клинерам мы доверяем — они проходят проверку и подписывают договор о материальной ответственности.',
  },
  {
    q: 'Что делать, если результат не устроил?',
    a: 'Мы даём гарантию на нашу работу. Если что-то не понравится — сообщите нам в течение 24 часов, и мы вернёмся и бесплатно исправим недочёты. Ваше удовлетворение важнее всего.',
  },
  {
    q: 'Работаете ли вы с юридическими лицами?',
    a: 'Да, работаем с ИП и ООО. Заключаем официальный договор, предоставляем все закрывающие документы. Для корпоративных клиентов действуют специальные условия при регулярном обслуживании.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section style={{ background: '#F9FAFB', padding: '100px 0' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 20px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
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
            <HelpCircle size={16} />
            Помощь
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#1C2B3A', marginBottom: 16, letterSpacing: '-0.02em' }}>
            Частые <span style={{ color: '#DC2626' }}>вопросы</span>
          </h2>
          <p style={{ fontSize: 'clamp(16px, 2vw, 18px)', color: '#64748B', maxWidth: 500, margin: '0 auto', lineHeight: 1.6 }}>
            Ответы на самые популярные вопросы о нашей работе и сервисе
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              style={{
                background: '#fff',
                borderRadius: 20,
                border: '1px solid',
                borderColor: openIndex === i ? '#DC2626' : '#F1F5F9',
                overflow: 'hidden',
                boxShadow: openIndex === i ? '0 10px 25px rgba(220, 38, 38, 0.05)' : 'none',
                transition: '0.2s',
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '24px 32px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontSize: 18, fontWeight: 700, color: openIndex === i ? '#DC2626' : '#1C2B3A', transition: '0.2s' }}>
                  {faq.q}
                </span>
                <ChevronDown
                  size={24}
                  style={{
                    color: openIndex === i ? '#DC2626' : '#94A3B8',
                    transform: openIndex === i ? 'rotate(180deg)' : 'none',
                    transition: '0.3s',
                    flexShrink: 0,
                  }}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div style={{ padding: '0 32px 32px', color: '#64748B', fontSize: 16, lineHeight: 1.7 }}>
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

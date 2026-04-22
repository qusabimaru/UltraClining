import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Екатерина М.',
    avatar: '👩',
    rating: 5,
    date: '14 апреля 2026',
    source: 'Google',
    text: 'Заказывала генеральную уборку после ремонта. Ребята приехали вовремя, работали очень аккуратно и тщательно. Особенно впечатлила кухня — убрали весь цемент и строительную пыль. Очень довольна результатом!',
    service: 'Уборка после ремонта',
  },
  {
    name: 'Александр Т.',
    avatar: '👨',
    rating: 5,
    date: '2 апреля 2026',
    source: 'Google',
    text: 'Замечательный сервис! Вызывал на химчистку дивана и двух кресел. Пятна от кофе и домашней кошки исчезли полностью. Работали быстро, всё высохло за 3 часа. Обязательно вернусь.',
    service: 'Химчистка мебели',
  },
  {
    name: 'Марина В.',
    avatar: '👩',
    rating: 5,
    date: '28 марта 2026',
    source: 'Google',
    text: 'Заказываю поддерживающую уборку раз в две недели уже 4 месяца. Всегда одна и та же девушка — знает, где что лежит, ничего не переставляет. Качество стабильное, рекомендую!',
    service: 'Поддерживающая уборка',
  },
  {
    name: 'Дмитрий К.',
    avatar: '👨',
    rating: 5,
    date: '20 марта 2026',
    source: 'Google',
    text: 'Офис 200 м² убирают каждую неделю. Работают вечером, не мешают сотрудникам. Все документы для бухгалтерии предоставили без напоминаний. Надёжные ребята.',
    service: 'Коммерческая уборка',
  },
];

function ReviewCard({ review }: { review: typeof reviews[0] }) {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 24,
        padding: '32px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        border: '1px solid #F1F5F9',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
      }}
    >
      <div style={{ position: 'absolute', top: 32, right: 32, color: '#F1F5F9' }}>
        <Quote size={48} fill="currentColor" />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: '#FEE2E2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
          }}
        >
          {review.avatar}
        </div>
        <div>
          <div style={{ fontWeight: 800, color: '#1C2B3A', fontSize: 16 }}>{review.name}</div>
          <div style={{ display: 'flex', gap: 2 }}>
            {[...Array(review.rating)].map((_, i) => (
              <Star key={i} size={14} color="#FFD700" fill="#FFD700" />
            ))}
          </div>
        </div>
      </div>

      <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.6, marginBottom: 24, flexGrow: 1 }}>
        «{review.text}»
      </p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 20, borderTop: '1px solid #F1F5F9' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#DC2626', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {review.service}
        </span>
        <span style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>{review.date}</span>
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section id="reviews" style={{ background: '#fff', padding: '80px 0' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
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
            Отзывы
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#1C2B3A', marginBottom: 16, letterSpacing: '-0.02em' }}>
            Нам доверяют <span style={{ color: '#DC2626' }}>сотни клиентов</span>
          </h2>
          <p style={{ fontSize: 'clamp(16px, 2vw, 18px)', color: '#64748B', maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
            Читайте отзывы о нашей работе от жителей Краснодара. Мы гордимся рейтингом 5.0 на Google Maps.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ReviewCard review={review} />
            </motion.div>
          ))}
        </div>
        
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 28px',
              borderRadius: 14,
              border: '2px solid #F1F5F9',
              color: '#1C2B3A',
              fontWeight: 700,
              textDecoration: 'none',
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
            Смотреть все отзывы на Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}

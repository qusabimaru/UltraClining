import { useState, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

const cases = [
  {
    tag: 'После ремонта',
    title: 'Квартира после ремонта',
    desc: 'После ремонта на 90 м² осталась строительная пыль, цемент на полу и следы краски. Наша команда из 3 человек справилась за один рабочий день.',
    result: 'Клиент готов к заселению',
    cost: '18 000 ₽',
    before: 'https://images.unsplash.com/photo-1592414744366-9ced52b9dab0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    after: 'https://images.unsplash.com/photo-1774716925810-e923c8206ed5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
  },
  {
    tag: 'Коммерческая уборка',
    title: 'Офис на Красной',
    desc: 'Регулярное обслуживание офиса 350 м². Раз в неделю полная уборка, ежедневная влажная уборка — всё по договору.',
    result: 'Сотрудники довольны, чисто всегда',
    cost: 'от 8 500 ₽/нед',
    before: 'https://images.unsplash.com/photo-1718066236069-a4d42a6436a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    after: 'https://images.unsplash.com/photo-1774716925810-e923c8206ed5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
  },
  {
    tag: 'Генеральная уборка',
    title: 'Кухня: генеральная',
    desc: 'Кухня не чистилась несколько месяцев. Жир на вытяжке, загрязнения за холодильником и плитой — справились с любым загрязнением.',
    result: 'Сияет как новая',
    cost: '3 200 ₽',
    before: 'https://images.unsplash.com/flagged/photo-1556438758-df7b9e0c0fe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    after: 'https://images.unsplash.com/flagged/photo-1556438758-df7b9e0c0fe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
  },
  {
    tag: 'Химчистка',
    title: 'Диван: химчистка',
    desc: 'Трёхместный диван с пятнами от кофе и домашних животных. Химчистка с профессиональным оборудованием — результат виден сразу.',
    result: 'Как только что из магазина',
    cost: '2 800 ₽',
    before: 'https://images.unsplash.com/photo-1686178827149-6d55c72d81df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
    after: 'https://images.unsplash.com/photo-1758272421615-d1f76c306178?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600',
  },
];

function BeforeAfterCard({ item }: { item: typeof cases[0] }) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setPosition(pct);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  return (
    <div style={{ background: '#fff', borderRadius: 24, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #F1F5F9' }}>
      {/* Comparison slider */}
      <div
        ref={containerRef}
        style={{ position: 'relative', height: 280, cursor: 'ew-resize', userSelect: 'none', overflow: 'hidden' }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After (base) */}
        <img
          src={item.after}
          alt="После"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {/* Before (overlay) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: `${position}%`,
            overflow: 'hidden',
            borderRight: '2px solid #DC2626',
          }}
        >
          <img
            src={item.before}
            alt="До"
            style={{ width: '100%', height: '100%', objectFit: 'cover', maxWidth: 'none', width: containerRef.current?.offsetWidth || '100%' }}
          />
        </div>
        {/* Handle */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: `${position}%`,
            transform: 'translate(-50%, -50%)',
            width: 40,
            height: 40,
            background: '#DC2626',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            boxShadow: '0 0 20px rgba(220, 38, 38, 0.4)',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', gap: 2 }}>
            <ChevronLeft size={16} />
            <ChevronRight size={16} />
          </div>
        </div>
        {/* Labels */}
        <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.5)', color: '#fff', padding: '4px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700, backdropFilter: 'blur(4px)' }}>ДО</div>
        <div style={{ position: 'absolute', top: 12, right: 12, background: '#DC2626', color: '#fff', padding: '4px 10px', borderRadius: 6, fontSize: 12, fontWeight: 700 }}>ПОСЛЕ</div>
      </div>

      <div style={{ padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: '#DC2626', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.tag}</span>
        </div>
        <h3 style={{ fontSize: 20, fontWeight: 800, color: '#1C2B3A', marginBottom: 12 }}>{item.title}</h3>
        <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.6, marginBottom: 20 }}>{item.desc}</p>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#F8FAFC', padding: '12px 16px', borderRadius: 12, marginBottom: 16 }}>
          <CheckCircle2 size={18} color="#DC2626" />
          <span style={{ fontSize: 14, fontWeight: 600, color: '#1C2B3A' }}>{item.result}</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 14, color: '#94A3B8', fontWeight: 600 }}>Стоимость:</span>
          <span style={{ fontSize: 18, fontWeight: 800, color: '#DC2626' }}>{item.cost}</span>
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfterSection() {
  return (
    <section style={{ background: '#F9FAFB', padding: '80px 0' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24, marginBottom: 48 }}>
          <div style={{ maxWidth: 600 }}>
            <span style={{ color: '#DC2626', fontWeight: 800, fontSize: 14, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: 12 }}>Результаты</span>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#1C2B3A', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              Как мы <span style={{ color: '#DC2626' }}>убираем</span>
            </h2>
          </div>
          <p style={{ fontSize: 17, color: '#64748B', maxWidth: 450, lineHeight: 1.6 }}>
            Посмотрите реальные примеры наших работ. Перемещайте ползунок, чтобы увидеть разницу.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {cases.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <BeforeAfterCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

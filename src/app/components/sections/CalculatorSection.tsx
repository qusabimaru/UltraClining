import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Calculator, ChevronDown, Check } from 'lucide-react';

type ObjectType = 'apartment' | 'house' | 'office' | 'other';
type CleaningType = 'general' | 'regular' | 'renovation' | 'commercial' | 'post-fire';

const BASE_PRICES: Record<CleaningType, Record<ObjectType, number>> = {
  general:     { apartment: 150, house: 180, office: 160, other: 160 },
  regular:     { apartment: 100, house: 120, office: 110, other: 110 },
  renovation:  { apartment: 200, house: 220, office: 210, other: 210 },
  commercial:  { apartment: 180, house: 180, office: 180, other: 180 },
  'post-fire': { apartment: 250, house: 270, office: 260, other: 260 },
};

const CLEANING_LABELS: Record<CleaningType, string> = {
  general: 'Генеральная',
  regular: 'Поддерживающая',
  renovation: 'После ремонта',
  commercial: 'Коммерческая',
  'post-fire': 'После пожара',
};

const EXTRA_SERVICES = [
  { id: 'windows', label: 'Мытьё окон (4 створки)', price: 1600 },
  { id: 'fridge', label: 'Чистка холодильника', price: 500 },
  { id: 'sofa', label: 'Химчистка дивана', price: 2500 },
  { id: 'balcony', label: 'Уборка балкона', price: 1200 },
  { id: 'cabinet', label: 'Чистка шкафов', price: 800 },
  { id: 'oven', label: 'Чистка духовки', price: 600 },
];

export default function CalculatorSection() {
  const [objectType, setObjectType] = useState<ObjectType>('apartment');
  const [area, setArea] = useState(50);
  const [cleaningType, setCleaningType] = useState<CleaningType>('general');
  const [extras, setExtras] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);

  const toggleExtra = (id: string) => {
    const next = new Set(extras);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExtras(next);
  };

  const price = useMemo(() => {
    const base = BASE_PRICES[cleaningType][objectType] * area;
    const extrasTotal = EXTRA_SERVICES.filter(e => extras.has(e.id)).reduce((sum, e) => sum + e.price, 0);
    return base + extrasTotal;
  }, [objectType, area, cleaningType, extras]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="calc" style={{ background: '#fff', padding: '80px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px' }}>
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
            <Calculator size={16} />
            Калькулятор
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#1C2B3A', marginBottom: 16, letterSpacing: '-0.02em' }}>
            Узнайте цену за <span style={{ color: '#DC2626' }}>30 секунд</span>
          </h2>
          <p style={{ fontSize: 'clamp(16px, 2vw, 18px)', color: '#64748B', maxWidth: 500, margin: '0 auto', lineHeight: 1.6 }}>
            Настройте параметры — стоимость обновится мгновенно
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40 }}>
          {/* Settings */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {/* Object Type */}
            <div>
              <label style={{ display: 'block', fontSize: 14, fontWeight: 700, color: '#1C2B3A', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Что убираем?</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                {[
                  { id: 'apartment', label: 'Квартира' },
                  { id: 'house', label: 'Дом' },
                  { id: 'office', label: 'Офис' },
                  { id: 'other', label: 'Другое' },
                ].map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => setObjectType(opt.id as ObjectType)}
                    style={{
                      padding: '14px',
                      borderRadius: 12,
                      border: '2px solid',
                      borderColor: objectType === opt.id ? '#DC2626' : '#F1F5F9',
                      background: objectType === opt.id ? '#FEE2E2' : '#F8FAFC',
                      color: objectType === opt.id ? '#DC2626' : '#64748B',
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: '0.2s',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Area */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <label style={{ fontSize: 14, fontWeight: 700, color: '#1C2B3A', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Площадь</label>
                <span style={{ fontSize: 18, fontWeight: 800, color: '#DC2626' }}>{area} м²</span>
              </div>
              <input
                type="range"
                min="10"
                max="500"
                value={area}
                onChange={e => setArea(Number(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: '#DC2626',
                  height: 6,
                  borderRadius: 3,
                  cursor: 'pointer',
                }}
              />
            </div>

            {/* Cleaning Type */}
            <div>
              <label style={{ display: 'block', fontSize: 14, fontWeight: 700, color: '#1C2B3A', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Тип уборки</label>
              <div style={{ position: 'relative' }}>
                <select
                  value={cleaningType}
                  onChange={e => setCleaningType(e.target.value as CleaningType)}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    borderRadius: 12,
                    border: '2px solid #F1F5F9',
                    background: '#F8FAFC',
                    color: '#1C2B3A',
                    fontWeight: 700,
                    appearance: 'none',
                    cursor: 'pointer',
                    fontSize: 16,
                  }}
                >
                  {Object.entries(CLEANING_LABELS).map(([id, label]) => (
                    <option key={id} value={id}>{label}</option>
                  ))}
                </select>
                <ChevronDown size={20} style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#64748B' }} />
              </div>
            </div>

            {/* Extras */}
            <div>
              <label style={{ display: 'block', fontSize: 14, fontWeight: 700, color: '#1C2B3A', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Дополнительно</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10 }}>
                {EXTRA_SERVICES.map(extra => (
                  <button
                    key={extra.id}
                    onClick={() => toggleExtra(extra.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '12px 16px',
                      borderRadius: 12,
                      border: '1px solid',
                      borderColor: extras.has(extra.id) ? '#DC2626' : '#F1F5F9',
                      background: extras.has(extra.id) ? '#FEE2E2' : '#fff',
                      color: extras.has(extra.id) ? '#DC2626' : '#64748B',
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: '0.2s',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{
                      width: 18,
                      height: 18,
                      borderRadius: 4,
                      border: '2px solid',
                      borderColor: extras.has(extra.id) ? '#DC2626' : '#CBD5E1',
                      background: extras.has(extra.id) ? '#DC2626' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      flexShrink: 0,
                    }}>
                      {extras.has(extra.id) && <Check size={14} strokeWidth={4} />}
                    </div>
                    {extra.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result Card */}
          <div style={{ position: 'sticky', top: 100, height: 'fit-content' }}>
            <div style={{
              background: '#1C2B3A',
              borderRadius: 32,
              padding: '40px',
              color: '#fff',
              boxShadow: '0 20px 50px rgba(28, 43, 58, 0.2)',
            }}>
              <h4 style={{ fontSize: 16, fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: 32, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Итоговая стоимость</h4>
              
              <div style={{ marginBottom: 40 }}>
                <div style={{ fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 900, color: '#fff', lineHeight: 1 }}>
                  ~{price.toLocaleString('ru-RU')} ₽
                </div>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginTop: 12 }}>Окончательная цена после осмотра</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {!submitted ? (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <input
                      required
                      placeholder="Ваше имя"
                      style={{
                        width: '100%',
                        padding: '16px 20px',
                        borderRadius: 14,
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#fff',
                        fontSize: 16,
                      }}
                    />
                    <input
                      required
                      type="tel"
                      placeholder="+7 (___) ___-__-__"
                      style={{
                        width: '100%',
                        padding: '16px 20px',
                        borderRadius: 14,
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#fff',
                        fontSize: 16,
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        padding: '18px',
                        borderRadius: 14,
                        background: '#DC2626',
                        color: '#fff',
                        fontWeight: 800,
                        fontSize: 16,
                        border: 'none',
                        cursor: 'pointer',
                        marginTop: 12,
                        boxShadow: '0 8px 20px rgba(220, 38, 38, 0.3)',
                      }}
                    >
                      Забронировать уборку
                    </button>
                  </form>
                ) : (
                  <div style={{ textAlign: 'center', padding: '20px 0' }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyCenter: 'center', margin: '0 auto 20px', color: '#fff' }}>
                      <Check size={32} style={{ margin: 'auto' }} />
                    </div>
                    <h5 style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>Заявка принята!</h5>
                    <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>Мы перезвоним вам в течение 5 минут для подтверждения.</p>
                  </div>
                )}
                
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginTop: 12 }}>
                  Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useLocation, Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { CheckCircle, Clock, Star, ArrowRight, ChevronDown, Check } from 'lucide-react';

type ServiceData = {
  title: string;
  h1: string;
  subtitle: string;
  desc: string;
  image: string;
  price: string;
  priceTable: { label: string; price: string }[];
  includes: string[];
  steps: { icon: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  tag: string;
};

const serviceData: Record<string, ServiceData> = {
  'generalnaya-uborka': {
    title: 'Генеральная уборка',
    h1: 'Генеральная уборка квартир и домов в Краснодаре',
    subtitle: 'Полная уборка каждого сантиметра — от потолков до плинтусов',
    desc: 'Генеральная уборка — это комплексная глубокая очистка всего помещения. Подходит для квартир, которые давно не убирались, перед праздниками, после длительного отсутствия или смены жильцов. Наша команда работает по подробному чек-листу и не пропускает ни одного угла.',
    image: 'https://images.unsplash.com/photo-1758272421615-d1f76c306178?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900',
    price: 'от 150 ₽/м²',
    priceTable: [
      { label: 'Квартира-студия до 30 м²', price: 'от 4 500 ₽' },
      { label: '1-комнатная квартира', price: 'от 6 000 ₽' },
      { label: '2-комнатная квартира', price: 'от 9 000 ₽' },
      { label: '3-комнатная квартира', price: 'от 12 000 ₽' },
      { label: 'Частный дом до 100 м²', price: 'от 18 000 ₽' },
    ],
    includes: [
      'Уборка потолков, стен, плинтусов',
      'Влажная уборка всех поверхностей',
      'Глубокая чистка кухни — плита, вытяжка, фасады',
      'Санузел: дезинфекция, удаление известкового налёта',
      'Мытьё внутри шкафов и тумбочек',
      'Пылесос мебели и ковров',
      'Уборка балкона/лоджии',
      'Вынос мусора',
    ],
    steps: [
      { icon: '📝', title: 'Заявка', desc: 'Звоните или пишите в WhatsApp — расскажите о задаче' },
      { icon: '💬', title: 'Расчёт', desc: 'Менеджер назовёт точную цену и согласует время' },
      { icon: '🚗', title: 'Выезд', desc: 'Команда приедет со всем необходимым' },
      { icon: '🧹', title: 'Уборка', desc: 'Работаем по чек-листу — каждый угол, каждая поверхность' },
      { icon: '✅', title: 'Приёмка', desc: 'Проверяем вместе и даём гарантию результата' },
    ],
    faqs: [
      { q: 'Сколько времени займёт генеральная уборка?', a: 'Зависит от площади и запущенности. Обычно 1-комнатная квартира — 3–4 часа, 3-комнатная — 6–8 часов. Работает команда из 2–3 человек.' },
      { q: 'Нужно ли убирать вещи перед уборкой?', a: 'Желательно убрать личные вещи с поверхностей. Если этого не сделать — клинеры аккуратно сдвинут предметы и вернут на место.' },
      { q: 'Вы убираете внутри шкафов?', a: 'Да, по запросу. Чистка внутри шкафов входит в стандартный чек-лист генеральной уборки.' },
      { q: 'Можно ли заказать уборку без присутствия хозяев?', a: 'Да, многие клиенты оставляют ключ или передают код. Все клинеры проверены и подписали договор о материальной ответственности.' },
      { q: 'Что если я не доволен результатом?', a: 'Гарантия — 24 часа. Если что-то не понравится, перезвоните — вернёмся и переделаем бесплатно.' },
    ],
    tag: 'Генеральная уборка',
  },
  'podderzhivayushchaya-uborka': {
    title: 'Поддерживающая уборка',
    h1: 'Поддерживающая уборка квартир в Краснодаре',
    subtitle: 'Регулярная уборка для постоянной чистоты в вашем доме',
    desc: 'Поддерживающая уборка — это регулярное поддержание чистоты. Идеально для занятых людей, молодых семей и тех, кто ценит своё время. Доступна разовая или регулярная (раз в неделю / раз в 2 недели). Одни и те же специалисты — они знают ваш дом.',
    image: 'https://images.unsplash.com/photo-1758272421751-963195322eaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900',
    price: 'от 100 ₽/м²',
    priceTable: [
      { label: 'Квартира до 30 м²', price: 'от 3 000 ₽' },
      { label: '1-комнатная квартира', price: 'от 4 000 ₽' },
      { label: '2-комнатная квартира', price: 'от 6 000 ₽' },
      { label: '3-комнатная квартира', price: 'от 8 000 ₽' },
      { label: 'Регулярная скидка 10%', price: 'при подписке' },
    ],
    includes: [
      'Пылесосить ковры и мягкую мебель',
      'Влажная уборка полов',
      'Протирка поверхностей и зеркал',
      'Уборка кухни: плита, столешница, раковина',
      'Уборка санузла и ванной',
      'Вытирание пыли с мебели',
      'Вынос мусора',
      'Наведение порядка по запросу',
    ],
    steps: [
      { icon: '📅', title: 'Расписание', desc: 'Выбираете удобные дни и время для регулярных визитов' },
      { icon: '👤', title: 'Ваш клинер', desc: 'Закрепляем за вами постоянного специалиста' },
      { icon: '🔑', title: 'Доступ', desc: 'Можно оставить ключ или код — приедем без вас' },
      { icon: '🧹', title: 'Уборка', desc: 'По вашему чек-листу, учитываем пожелания' },
      { icon: '📱', title: 'Отчёт', desc: 'Фото результата в мессенджер после каждой уборки' },
    ],
    faqs: [
      { q: 'Как часто нужна поддерживающая уборка?', a: 'Зависит от образа жизни. Для семьи с детьми — раз в неделю, для одного человека — раз в 2 недели. Поможем подобрать оптимальный формат.' },
      { q: 'Можно ли попросить клинера убрать что-то конкретное?', a: 'Да, у нас гибкий подход. Можно составить свой список задач или добавить/убрать пункты из стандартного.' },
      { q: 'Если клинер заболеет, что будет?', a: 'Мы предупредим заранее и пришлём замену — другого проверенного специалиста.' },
      { q: 'Есть ли скидка на регулярную уборку?', a: 'Да, при подписке на 3+ уборки в месяц — скидка 10–15%. Уточните у менеджера.' },
      { q: 'Можно ли отменить визит?', a: 'Да, за 24 часа — без штрафа. Если нужно перенести — согласуем удобную дату.' },
    ],
    tag: 'Поддерживающая уборка',
  },
  'uborka-posle-remonta': {
    title: 'Уборка после ремонта',
    h1: 'Профессиональная уборка после ремонта в Краснодаре',
    subtitle: 'Удалим строительную пыль и следы ремонта — ваш дом готов к жизни',
    desc: 'Уборка после ремонта требует особого подхода и профессионального оборудования. Обычный пылесос не справится со строительной пылью, а неправильная химия может испортить новые материалы. Мы используем промышленные пылесосы и специализированные средства.',
    image: 'https://images.unsplash.com/photo-1592414744366-9ced52b9dab0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900',
    price: 'от 200 ₽/м²',
    priceTable: [
      { label: 'Квартира-студия', price: 'от 6 000 ₽' },
      { label: '1-комнатная квартира', price: 'от 8 000 ₽' },
      { label: '2-комнатная квартира', price: 'от 12 000 ₽' },
      { label: 'Частный дом', price: 'от 20 000 ₽' },
    ],
    includes: [
      'Удаление строительной пыли со всех поверхностей',
      'Мытьё окон после ремонта (удаление наклеек, цемента)',
      'Чистка радиаторов и вентиляционных решёток',
      'Влажная уборка стен и потолков',
      'Глубокая очистка полов и плинтусов',
      'Уборка сантехники от затирки и цемента',
      'Протирка осветительных приборов',
      'Вынос мелкого строительного мусора',
    ],
    steps: [
      { icon: '👷', title: 'Осмотр', desc: 'Оцениваем объем работ и сложность загрязнений' },
      { icon: '🏗️', title: 'Подготовка', desc: 'Привозим промышленное оборудование и химию' },
      { icon: '💨', title: 'Обеспыливание', desc: 'Удаляем пыль со всех поверхностей сверху вниз' },
      { icon: '✨', title: 'Чистка', desc: 'Удаляем следы краски, затирки, клея и скотча' },
      { icon: '🛁', title: 'Финиш', desc: 'Финальная влажная уборка и приёмка результата' },
    ],
    faqs: [
      { q: 'Когда лучше заказывать уборку после ремонта?', a: 'Когда все строительные и монтажные работы полностью завершены. Пыль оседает еще 2–3 дня после финиша работ.' },
      { q: 'Входит ли мытьё окон в стоимость?', a: 'Да, в уборку после ремонта мытьё окон входит обязательно, так как они всегда в пыли и следах скотча/цемента.' },
      { q: 'Как вы удаляете строительную пыль?', a: 'Используем промышленные пылесосы Karcher и влажную уборку в несколько этапов с частой сменой воды.' },
      { q: 'Справитесь ли вы со следами затирки на плитке?', a: 'Да, используем специальные кислотные очистители, которые растворяют затирку, не повреждая саму плитку.' },
    ],
    tag: 'После ремонта',
  },
  'himchistka-mebeli': {
    title: 'Химчистка мебели',
    h1: 'Профессиональная химчистка диванов и матрасов в Краснодаре',
    subtitle: 'Удалим пятна, запахи и аллергены — ваша мебель как новая',
    desc: 'Химчистка на дому — это эффективный способ вернуть мебели первозданный вид. Мы используем метод экстракции: под давлением впрыскиваем чистящий раствор вглубь ткани и тут же высасываем его вместе с грязью.',
    image: 'https://images.unsplash.com/photo-1686178827149-6d55c72d81df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=900',
    price: 'от 1 500 ₽',
    priceTable: [
      { label: 'Диван 2-местный', price: 'от 2 500 ₽' },
      { label: 'Диван 3-местный', price: 'от 3 500 ₽' },
      { label: 'Кресло', price: 'от 1 500 ₽' },
      { label: 'Матрас 2-спальный (2 стороны)', price: 'от 3 000 ₽' },
      { label: 'Стул с мягкой спинкой', price: 'от 400 ₽' },
    ],
    includes: [
      'Предварительная очистка от пыли и мусора',
      'Подбор химии под тип ткани',
      'Удаление сложных пятен (кофе, вино, кровь)',
      'Нейтрализация неприятных запахов',
      'Глубокая экстракторная чистка',
      'Промывка чистой водой от остатков химии',
      'Кондиционирование ворса',
    ],
    steps: [
      { icon: '🔍', title: 'Тест', desc: 'Проверяем реакцию ткани на чистящее средство' },
      { icon: '🧼', title: 'Пятна', desc: 'Наносим пятновыводители на сложные загрязнения' },
      { icon: '🌀', title: 'Экстракция', desc: 'Основной этап глубокой чистки оборудованием' },
      { icon: '💧', title: 'Промывка', desc: 'Удаляем остатки химии и грязи до чистой воды' },
      { icon: '🌬️', title: 'Сушка', desc: 'Мебель сохнет естественным путем 3–8 часов' },
    ],
    faqs: [
      { q: 'Как долго сохнет мебель после химчистки?', a: 'Обычно от 4 до 10 часов, зависит от материала и влажности в помещении.' },
      { q: 'Удаляете ли вы запах мочи домашних животных?', a: 'Да, используем специальные энзимные средства, которые расщепляют источник запаха на молекулярном уровне.' },
      { q: 'Безопасна ли химия для детей?', a: 'Да, мы используем профессиональные средства Chemspec и Prochem, которые полностью вымываются из ткани и гипоаллергенны.' },
    ],
    tag: 'Химчистка',
  },
};

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: 14,
        border: `2px solid ${open ? '#DC2626' : '#F0F4F8'}`,
        background: open ? '#FEE2E2' : '#fff',
        transition: '0.2s',
        overflow: 'hidden',
        marginBottom: 10,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{ fontSize: 16, fontWeight: 700, color: open ? '#DC2626' : '#1C2B3A' }}>{q}</span>
        <div
          style={{
            transform: open ? 'rotate(180deg)' : '',
            transition: '0.3s',
            color: open ? '#DC2626' : '#94A3B8',
          }}
        >
          <ChevronDown size={18} />
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div style={{ padding: '0 20px 20px', color: '#64748B', fontSize: 14, lineHeight: 1.6 }}>{a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ServicePage() {
  const { pathname } = useLocation();
  const slug = pathname.replace('/', '');
  const data = serviceData[slug] || serviceData['generalnaya-uborka'];

  const [submitted, setSubmitted] = useState(false);

  return (
    <div style={{ background: '#fff' }}>
      {/* Hero */}
      <section
        style={{
          position: 'relative',
          minHeight: 'calc(100vh - 72px)',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          padding: '80px 0',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${data.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(28,43,58,0.9) 0%, rgba(220, 38, 38, 0.2) 100%)' }} />
        
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 1240, margin: '0 auto', padding: '0 20px', width: '100%' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', width: 'fit-content', padding: '8px 16px', borderRadius: 40, border: '1px solid rgba(255,255,255,0.2)' }}>
              ← На главную
            </Link>
            
            <div style={{ background: '#DC2626', color: '#fff', padding: '6px 16px', borderRadius: 40, fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24, display: 'inline-block' }}>
              {data.tag}
            </div>
            
            <h1 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 900, color: '#fff', marginBottom: 24, maxWidth: 800, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              {data.h1}
            </h1>
            
            <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: 'rgba(255,255,255,0.9)', maxWidth: 600, lineHeight: 1.6, marginBottom: 40 }}>
              {data.subtitle}
            </p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
              <div style={{ background: '#fff', color: '#1C2B3A', padding: '16px 28px', borderRadius: 16, fontWeight: 800, fontSize: 20 }}>
                {data.price}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: 16, border: '1px solid rgba(255,255,255,0.2)' }}>
                <Star size={20} color="#FFD700" fill="#FFD700" />
                <span style={{ color: '#fff', fontWeight: 700 }}>5.0 Рейтинг</span>
              </div>
            </div>

            <a
              href="#order"
              style={{
                display: 'inline-block',
                background: '#DC2626',
                color: '#fff',
                padding: '20px 40px',
                borderRadius: 16,
                textDecoration: 'none',
                fontWeight: 800,
                fontSize: 18,
                boxShadow: '0 10px 25px rgba(220, 38, 38, 0.4)',
                transition: '0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
            >
              Заказать расчет
            </a>
          </motion.div>
        </div>
      </section>

      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px' }}>
        {/* Features & Included */}
        <section style={{ padding: '100px 0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 80, alignItems: 'start' }}>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 style={{ fontSize: 32, fontWeight: 900, color: '#1C2B3A', marginBottom: 24 }}>Об услуге</h2>
              <p style={{ fontSize: 17, color: '#64748B', lineHeight: 1.8, marginBottom: 32 }}>{data.desc}</p>
              
              <div style={{ background: '#F8FAFC', borderRadius: 24, padding: '32px', border: '1px solid #F1F5F9' }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: '#1C2B3A', marginBottom: 24 }}>Цены</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {data.priceTable.map((row, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 16, borderBottom: i === data.priceTable.length - 1 ? 'none' : '1px solid #E2E8F0' }}>
                      <span style={{ fontSize: 15, fontWeight: 600, color: '#1C2B3A' }}>{row.label}</span>
                      <span style={{ fontSize: 16, fontWeight: 800, color: '#DC2626' }}>{row.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h2 style={{ fontSize: 32, fontWeight: 900, color: '#1C2B3A', marginBottom: 32 }}>Что входит</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
                {data.includes.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Check size={14} color="#DC2626" strokeWidth={4} />
                    </div>
                    <span style={{ fontSize: 16, color: '#475569', lineHeight: 1.5, fontWeight: 500 }}>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Process */}
        <section style={{ background: '#F9FAFB', borderRadius: 40, padding: '80px 40px', marginBottom: 100 }}>
          <h2 style={{ fontSize: 32, fontWeight: 900, color: '#1C2B3A', marginBottom: 48, textAlign: 'center' }}>Этапы работы</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
            {data.steps.map((step, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 24, padding: '32px', border: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: 11, color: '#DC2626', fontWeight: 800, letterSpacing: '0.1em', marginBottom: 16, textTransform: 'uppercase' }}>ШАГ {i + 1}</div>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{step.icon}</div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#1C2B3A', marginBottom: 8 }}>{step.title}</h4>
                <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.5 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ & Form */}
        <section id="order" style={{ paddingBottom: 100 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 80 }}>
            <div>
              <h2 style={{ fontSize: 32, fontWeight: 900, color: '#1C2B3A', marginBottom: 40 }}>Вопросы и ответы</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {data.faqs.map((faq, i) => (
                  <FAQItem key={i} q={faq.q} a={faq.a} />
                ))}
              </div>
            </div>

            <div style={{ background: '#1C2B3A', borderRadius: 32, padding: '48px', color: '#fff', height: 'fit-content' }}>
              {!submitted ? (
                <form
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
                >
                  <h3 style={{ fontSize: 28, fontWeight: 900, marginBottom: 12 }}>Заказать уборку</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 24 }}>Оставьте номер — мы перезвоним для уточнения деталей.</p>
                  
                  <input
                    required
                    placeholder="Ваше имя"
                    style={{ width: '100%', padding: '18px 24px', borderRadius: 14, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: 16 }}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    style={{ width: '100%', padding: '18px 24px', borderRadius: 14, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: 16 }}
                  />
                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      padding: '18px',
                      borderRadius: 14,
                      background: '#DC2626',
                      color: '#fff',
                      fontWeight: 800,
                      fontSize: 18,
                      border: 'none',
                      cursor: 'pointer',
                      marginTop: 8,
                      boxShadow: '0 10px 25px rgba(220, 38, 38, 0.3)',
                    }}
                  >
                    Отправить заявку
                  </button>
                </form>
              ) : (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    <Check size={32} strokeWidth={3} />
                  </div>
                  <h3 style={{ fontSize: 24, fontWeight: 900, marginBottom: 12 }}>Заявка принята!</h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)' }}>Мы свяжемся с вами в ближайшее время.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

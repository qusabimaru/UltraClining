import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Check, MessageCircle } from 'lucide-react';

export default function CTASection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contacts-form"
      style={{
        background: '#1C2B3A',
        padding: '100px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative blobs */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'rgba(220, 38, 38, 0.1)',
          filter: 'blur(80px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -100,
          left: -100,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'rgba(220, 38, 38, 0.05)',
          filter: 'blur(60px)',
        }}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px', position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 64,
            alignItems: 'center',
          }}
        >
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              style={{
                fontSize: 'clamp(32px, 5vw, 56px)',
                fontWeight: 900,
                color: '#fff',
                marginBottom: 20,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Закажите уборку <br /><span style={{ color: '#DC2626' }}>прямо сейчас</span>
            </h2>
            <p style={{ fontSize: 20, color: 'rgba(255,255,255,0.7)', marginBottom: 40, lineHeight: 1.6 }}>
              Оставьте заявку — перезвоним в течение 5 минут для консультации и расчета точной стоимости.
            </p>

            {/* Contact options */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
              <a
                href="tel:+79181402706"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: '#DC2626',
                  borderRadius: 16,
                  padding: '16px 24px',
                  textDecoration: 'none',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 16,
                  boxShadow: '0 8px 20px rgba(220, 38, 38, 0.3)',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
              >
                <Phone size={20} fill="currentColor" />
                +7 (918) 140-27-06
              </a>
              <a
                href="https://wa.me/79181402706"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  background: '#25D366',
                  borderRadius: 16,
                  padding: '16px 24px',
                  textDecoration: 'none',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 16,
                  boxShadow: '0 8px 20px rgba(37, 211, 102, 0.2)',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
              >
                <MessageCircle size={20} fill="currentColor" />
                Написать в WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              background: '#fff',
              borderRadius: 32,
              padding: '48px',
              boxShadow: '0 30px 60px rgba(0,0,0,0.2)',
            }}
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h3 style={{ fontSize: 24, fontWeight: 800, color: '#1C2B3A', marginBottom: 8 }}>Быстрая заявка</h3>
                <input
                  required
                  placeholder="Ваше имя"
                  style={{
                    width: '100%',
                    padding: '18px 24px',
                    borderRadius: 14,
                    background: '#F8FAFC',
                    border: '2px solid #F1F5F9',
                    color: '#1C2B3A',
                    fontSize: 16,
                    fontWeight: 500,
                  }}
                />
                <input
                  required
                  type="tel"
                  placeholder="Номер телефона"
                  style={{
                    width: '100%',
                    padding: '18px 24px',
                    borderRadius: 14,
                    background: '#F8FAFC',
                    border: '2px solid #F1F5F9',
                    color: '#1C2B3A',
                    fontSize: 16,
                    fontWeight: 500,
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
                    fontSize: 18,
                    border: 'none',
                    cursor: 'pointer',
                    marginTop: 8,
                    boxShadow: '0 10px 25px rgba(220, 38, 38, 0.3)',
                    transition: '0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
                >
                  Отправить заявку
                </button>
                <p style={{ fontSize: 13, color: '#94A3B8', textAlign: 'center', marginTop: 12 }}>
                  Отправляя форму, вы соглашаетесь с политикой конфиденциальности
                </p>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: '#10B981',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)',
                }}>
                  <Check size={40} strokeWidth={3} />
                </div>
                <h3 style={{ fontSize: 28, fontWeight: 900, color: '#1C2B3A', marginBottom: 12 }}>Спасибо!</h3>
                <p style={{ fontSize: 18, color: '#64748B', lineHeight: 1.6 }}>Ваша заявка принята. Менеджер свяжется с вами в ближайшее время.</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

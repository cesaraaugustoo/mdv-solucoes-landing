import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle, Shield, Zap, Star, TrendingUp } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { useRef } from 'react';
import Button from '../components/Button';
import { WHATSAPP_URL } from '../data';

// ─── Particles ────────────────────────────────────────────────────────────────
const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: `${(i * 37 + 7) % 97}%`,
  y: `${(i * 53 + 11) % 93}%`,
  size: (i % 4) + 2,
  duration: (i % 4) + 3.5,
  delay: (i % 6) * 0.4,
}));

function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/10"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={{ y: [0, -22, 0], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

// ─── Financial Card Mockup ─────────────────────────────────────────────────────
const CHART_BARS = [38, 55, 44, 70, 63, 82, 88, 75, 92, 86, 100];

function FinancialCard() {
  return (
    <motion.div
      className="relative perspective-[800px]"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Glow behind card */}
      <div className="absolute inset-[-24px] bg-blue-500/15 blur-[60px] rounded-3xl pointer-events-none" />

      {/* Main card */}
      <motion.div
        className="relative glass rounded-[28px] p-7 w-[330px] sm:w-[360px] shadow-[0_24px_80px_rgba(0,0,0,0.4)]"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Card header */}
        <div className="flex items-center justify-between mb-7">
          <div>
            <p className="text-white/50 text-[11px] font-semibold uppercase tracking-widest mb-1">
              MDV Soluções
            </p>
            <p className="text-white font-bold text-[17px]">Crédito Consignado CLT</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#F0D060] flex items-center justify-center shadow-lg">
            <span className="text-[#0A1F44] font-black text-base">M</span>
          </div>
        </div>

        {/* Amount */}
        <div className="mb-6">
          <p className="text-white/50 text-xs mb-1.5">Crédito Disponível</p>
          <motion.p
            className="text-[42px] font-black text-white leading-none tracking-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            R$ 25.000
          </motion.p>
        </div>

        {/* Chart */}
        <div className="mb-6 h-14 flex items-end gap-[3px]">
          {CHART_BARS.map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-[#2563EB]/70 to-[#60A5FA]/50"
              style={{ height: `${h}%` }}
              initial={{ scaleY: 0, originY: '100%' }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 1.1 + i * 0.04, duration: 0.45, ease: 'easeOut' }}
            />
          ))}
        </div>

        {/* Row info */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="p-3 rounded-2xl bg-white/5">
            <p className="text-white/50 text-[11px] mb-1">Melhores taxas</p>
            <p className="text-white font-bold text-base">do mercado</p>
          </div>
          <div className="p-3 rounded-2xl bg-white/5">
            <p className="text-white/50 text-[11px] mb-1">Prazo até</p>
            <p className="text-white font-bold text-base">96 meses</p>
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
          <div className="flex items-center gap-2.5">
            <motion.div
              className="w-2.5 h-2.5 rounded-full bg-emerald-400"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            <span className="text-white/80 text-sm font-medium">Aprovação Imediata</span>
          </div>
          <span className="text-emerald-400 text-xs font-bold bg-emerald-400/15 px-2.5 py-1 rounded-lg">
            ✓ CLT
          </span>
        </div>
      </motion.div>

      {/* Badge: Online */}
      <motion.div
        className="absolute -top-5 -right-5 glass rounded-2xl px-3.5 py-2 text-xs font-bold text-white border border-white/15 shadow-lg"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-emerald-400 mr-1.5">●</span>100% Online
      </motion.div>

      {/* Badge: Parcela */}
      <motion.div
        className="absolute -bottom-5 -left-5 glass rounded-2xl px-4 py-2.5 shadow-lg border border-white/10"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      >
        <p className="text-white/50 text-[10px] font-medium mb-0.5">Parcela a partir de</p>
        <p className="text-[#D4AF37] font-black text-lg leading-none">R$ 280<span className="text-sm">/mês</span></p>
      </motion.div>

      {/* Badge: Trending */}
      <motion.div
        className="absolute top-1/2 -left-12 glass rounded-xl px-3 py-2 shadow-lg border border-white/10 hidden sm:flex items-center gap-2"
        animate={{ x: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      >
        <TrendingUp size={14} className="text-emerald-400" />
        <span className="text-white text-xs font-semibold whitespace-nowrap">+5.000 aprovações</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
const FEATURES = [
  'As melhores taxas do mercado',
  'Dinheiro na conta em até 24 horas',
  'Sem consulta ao SPC/Serasa',
  'Processo 100% digital e seguro',
];

const TRUST = [
  { icon: Shield, label: 'Dados Protegidos' },
  { icon: Zap, label: 'Resposta Imediata' },
  { icon: Star, label: '4.9 / 5 Estrelas' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);

  return (
    <section ref={sectionRef} className="relative min-h-screen mesh-gradient flex items-center overflow-hidden pt-20">
      {/* Parallax bg layer */}
      <motion.div className="absolute inset-0 line-grid pointer-events-none" style={{ y: bgY }} />

      {/* Orbs */}
      <div className="absolute top-0 right-[-10%] w-[700px] h-[700px] rounded-full bg-blue-600/8 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-indigo-600/8 blur-[120px] pointer-events-none" />

      <Particles />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Left — Copy */}
          <motion.div variants={container} initial="hidden" animate="show">
            {/* Pill badge */}
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 border border-white/15 text-white/85 text-sm font-medium backdrop-blur-sm mb-7">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Crédito Consignado CLT — Aprovação Rápida
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl xl:text-[3.6rem] font-black text-white leading-[1.08] mb-6"
            >
              Crédito Consignado CLT com{' '}
              <span className="text-gradient-gold">Aprovação Rápida</span>{' '}
              e 100% Online
            </motion.h1>

            {/* Sub */}
            <motion.p variants={item} className="text-[17px] text-white/65 leading-relaxed mb-9 max-w-xl">
              As menores taxas do mercado, dinheiro na conta em até 24 horas.
              Sem burocracia, sem complicação. Simule agora — é gratuito e sem compromisso.
            </motion.p>

            {/* Feature list */}
            <motion.ul variants={item} className="space-y-3 mb-10">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-400/15 flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={13} className="text-emerald-400" />
                  </div>
                  <span className="text-white/75 text-sm font-medium">{f}</span>
                </li>
              ))}
            </motion.ul>

            {/* CTAs */}
            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button href="#simulacao" variant="gold" size="lg" className="font-black">
                Simular Agora — É Grátis
                <ArrowRight size={20} />
              </Button>
              <Button
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
              >
                <WhatsAppIcon size={20} />
                Falar no WhatsApp
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div variants={item} className="flex flex-wrap gap-3">
              {TRUST.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm"
                >
                  <Icon size={13} className="text-[#D4AF37]" />
                  <span className="text-white/60 text-xs font-medium">{label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Card */}
          <div className="flex justify-center lg:justify-end">
            <FinancialCard />
          </div>
        </div>
      </div>

      {/* Bottom fade to white */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}

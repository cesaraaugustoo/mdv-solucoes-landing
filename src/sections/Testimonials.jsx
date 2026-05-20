import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={13}
          className={i < rating ? 'text-[#D4AF37] fill-[#D4AF37]' : 'text-gray-300 fill-gray-300'}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t, i }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.09, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-3xl p-7 shadow-card border border-gray-100/80 card-lift group relative overflow-hidden"
    >
      {/* Hover gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-blue-50/0 group-hover:from-blue-50/60 group-hover:to-indigo-50/40 transition-all duration-500 rounded-3xl pointer-events-none" />

      <div className="relative">
        {/* Quote icon */}
        <div className="w-9 h-9 rounded-xl bg-[#2563EB]/8 flex items-center justify-center mb-5">
          <Quote size={16} className="text-[#2563EB]" />
        </div>

        <p className="text-gray-600 leading-relaxed text-[15px] mb-6 min-h-[72px]">
          "{t.text}"
        </p>

        <div className="flex items-center justify-between pt-5 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarGradient} flex items-center justify-center flex-shrink-0 shadow-md`}
            >
              <span className="text-white text-xs font-bold">{t.avatar}</span>
            </div>
            <div>
              <p className="font-bold text-[#0A1F44] text-sm leading-tight">{t.name}</p>
              <p className="text-gray-400 text-xs mt-0.5">{t.role}</p>
            </div>
          </div>
          <Stars rating={t.rating} />
        </div>
      </div>
    </motion.article>
  );
}

const TRUST_ITEMS = [
  { value: '4.9/5', label: 'Avaliação Média' },
  { value: '5.000+', label: 'Clientes Atendidos' },
  { value: '98%', label: 'Recomendariam' },
  { value: '< 24h', label: 'Aprovação Média' },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-28 bg-[#F8FAFC] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-blue-100/50 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-indigo-100/50 blur-[70px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-18">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] text-sm font-semibold mb-5"
          >
            Depoimentos Reais
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl xl:text-5xl font-black text-[#0A1F44] mb-5"
          >
            O que nossos clientes{' '}
            <span className="text-gradient-blue">dizem sobre nós</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg"
          >
            Mais de 5.000 clientes satisfeitos. Veja como a MDV Soluções transformou
            a vida financeira de trabalhadores CLT em todo o Brasil.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={i} t={t} i={i} />
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-100 bg-white rounded-3xl border border-gray-100 shadow-card overflow-hidden"
        >
          {TRUST_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="py-8 text-center"
            >
              <div className="text-2xl sm:text-3xl font-black text-[#0A1F44] mb-1.5">{item.value}</div>
              <div className="text-gray-400 text-xs sm:text-sm font-medium">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import {
  Zap, Banknote, TrendingDown, Smartphone, Headphones, ShieldCheck,
} from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { BENEFITS } from '../data';

const ICON_MAP = { Zap, Banknote, TrendingDown, Smartphone, Headphones, ShieldCheck };

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Benefits() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="beneficios" className="py-28 bg-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-50 blur-[80px] opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-indigo-50 blur-[60px] opacity-70 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-18">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] text-sm font-semibold mb-5"
          >
            Por que escolher a MDV Soluções?
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl xl:text-5xl font-black text-[#0A1F44] mb-5"
          >
            Tudo que você precisa em um{' '}
            <span className="text-gradient-blue">único lugar</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Desenvolvemos a melhor experiência em crédito consignado CLT do mercado.
            Sem complicação, com total transparência.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
        >
          {BENEFITS.map((benefit, i) => {
            const Icon = ICON_MAP[benefit.icon];
            return (
              <motion.article
                key={i}
                variants={cardVariant}
                className="group relative bg-white border border-gray-100 rounded-3xl p-8 shadow-card card-lift cursor-default overflow-hidden"
              >
                {/* Hover gradient wash */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 rounded-3xl pointer-events-none`}
                />

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-400`}
                  style={{ boxShadow: `0 8px 24px ${benefit.glow}` }}
                >
                  {Icon && <Icon size={24} className="text-white" />}
                </div>

                {/* Text */}
                <h3 className="text-[#0A1F44] font-bold text-[19px] mb-3 leading-snug group-hover:text-[#2563EB] transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="text-gray-500 text-[15px] leading-relaxed">
                  {benefit.description}
                </p>

                {/* Bottom accent */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r ${benefit.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Award, Lock, Eye, Rocket, CheckCircle2 } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import { STATS, DIFFERENTIALS } from '../data';

const ICON_MAP = { Award, Lock, Eye, Rocket };

const SIMULATION_ROWS = [
  { label: 'Valor Solicitado', value: 'R$ 20.000,00', highlight: false },
  { label: 'Taxa de Juros', value: '1,29% a.m.', highlight: false },
  { label: 'Prazo', value: '60 meses', highlight: false },
  { label: 'Parcela Mensal', value: 'R$ 421,40', highlight: true },
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-28 bg-[#F8FAFC] relative overflow-hidden">
      {/* Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blue-100/60 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-indigo-100/50 blur-[70px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-r from-[#0A1F44] via-[#123D91] to-[#0A1F44] rounded-3xl p-10 mb-24 shadow-[0_16px_64px_rgba(10,31,68,0.25)] overflow-hidden"
        >
          {/* Card inner glow */}
          <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none rounded-3xl" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/10">
            {STATS.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center lg:px-8"
              >
                <div className="text-3xl sm:text-4xl xl:text-5xl font-black text-white mb-2 tabular-nums">
                  <AnimatedCounter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </div>
                <p className="text-white/50 text-sm font-medium">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Left — text + differentials */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] text-sm font-semibold mb-5"
            >
              Nossos Diferenciais
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl xl:text-5xl font-black text-[#0A1F44] mb-6 leading-[1.1]"
            >
              Por que somos a{' '}
              <span className="text-gradient-blue">melhor escolha</span>{' '}
              para o seu crédito
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.18 }}
              className="text-gray-500 text-lg leading-relaxed mb-10"
            >
              Com experiência consolidada no mercado financeiro, oferecemos uma solução
              completa, segura e ágil para trabalhadores CLT que buscam crédito com
              as melhores condições.
            </motion.p>

            <div className="space-y-7">
              {DIFFERENTIALS.map((item, i) => {
                const Icon = ICON_MAP[item.icon];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-start gap-5 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#0D2751] flex items-center justify-center flex-shrink-0 shadow-[0_8px_24px_rgba(37,99,235,0.25)] group-hover:scale-105 transition-transform duration-300">
                      {Icon && <Icon size={20} className="text-white" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0A1F44] text-[17px] mb-1.5">{item.title}</h4>
                      <p className="text-gray-500 text-[15px] leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right — simulation card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute inset-[-20px] bg-blue-500/10 blur-[60px] rounded-3xl pointer-events-none" />

            <div className="relative bg-gradient-to-br from-[#0A1F44] to-[#123D91] rounded-3xl p-8 shadow-[0_24px_80px_rgba(10,31,68,0.3)] overflow-hidden border border-white/5">
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-blue-500/8 blur-[50px] pointer-events-none" />

              <div className="relative">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <h3 className="text-white font-bold text-xl">Simulação de Operação</h3>
                </div>

                <div className="space-y-3 mb-6">
                  {SIMULATION_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className={`flex items-center justify-between p-4 rounded-2xl transition-colors ${
                        row.highlight
                          ? 'bg-[#D4AF37]/15 border border-[#D4AF37]/25'
                          : 'bg-white/5'
                      }`}
                    >
                      <span className={`text-sm font-medium ${row.highlight ? 'text-[#D4AF37]' : 'text-white/65'}`}>
                        {row.label}
                      </span>
                      <span className={`font-bold ${row.highlight ? 'text-[#D4AF37] text-xl' : 'text-white'}`}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <motion.div
                  className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25"
                  animate={{
                    borderColor: [
                      'rgba(16,185,129,0.25)',
                      'rgba(16,185,129,0.55)',
                      'rgba(16,185,129,0.25)',
                    ],
                  }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                >
                  <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0" />
                  <span className="text-emerald-400 font-semibold text-sm">
                    Pré-aprovado! Sujeito à análise de margem.
                  </span>
                </motion.div>

                <div className="mt-6 pt-6 border-t border-white/8 text-center">
                  <p className="text-white/35 text-xs">
                    *Simulação meramente ilustrativa. Valores sujeitos à análise de crédito.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Calculator, FileText, Search, CheckCircle } from 'lucide-react';
import { STEPS } from '../data';
import Button from '../components/Button';
import { WHATSAPP_URL } from '../data';
import WhatsAppIcon from '../components/WhatsAppIcon';

const ICON_MAP = { Calculator, FileText, Search, CheckCircle };

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-28 bg-[#0A1F44] relative overflow-hidden">
      {/* Bg orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-blue-600/6 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-indigo-700/6 blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/8 border border-white/12 text-white/80 text-sm font-semibold mb-5"
          >
            Processo Simples e Transparente
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl xl:text-5xl font-black text-white mb-5"
          >
            Como funciona?{' '}
            <span className="text-gradient-gold">É simples assim.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="text-white/55 text-lg max-w-2xl mx-auto"
          >
            Em apenas 4 passos, do pedido ao crédito na sua conta.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {/* Connector line (lg only) */}
          <div className="hidden lg:block absolute top-[88px] left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-px">
            <div className="h-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute top-[-3px] w-1.5 h-1.5 rounded-full bg-[#D4AF37]"
                style={{ left: `${i * 33.3 + 16.7}%` }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
              />
            ))}
          </div>

          {STEPS.map((step, i) => {
            const Icon = ICON_MAP[step.icon];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.14, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Big step number watermark */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-white/5 font-black text-[80px] leading-none select-none pointer-events-none">
                  {step.number}
                </div>

                {/* Icon circle */}
                <div className="relative z-10 w-[76px] h-[76px] rounded-[22px] bg-gradient-to-br from-[#2563EB] to-[#0D2751] flex items-center justify-center mb-6 shadow-[0_12px_40px_rgba(37,99,235,0.35)] border border-white/10 group-hover:scale-110 transition-transform duration-300">
                  {Icon && <Icon size={30} className="text-white" />}
                  {/* Pulse ring */}
                  <motion.div
                    className="absolute inset-0 rounded-[22px] border-2 border-[#2563EB]/40"
                    animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.55 }}
                  />
                </div>

                {/* Step label */}
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/25 text-[#D4AF37] text-[11px] font-bold tracking-wider mb-3">
                  PASSO {step.number}
                </span>

                <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-white/50 text-[15px] leading-relaxed max-w-[220px] mx-auto">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-center"
        >
          <p className="text-white/50 text-sm mb-6">
            Pronto para começar? É rápido, gratuito e sem compromisso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="#simulacao" variant="gold" size="lg" className="font-black">
              Começar Agora
            </Button>
            <Button
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
            >
              <WhatsAppIcon size={18} />
              Falar com Especialista
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

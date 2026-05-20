import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Zap, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import { WHATSAPP_NUMBER, WHATSAPP_URL } from '../data';

const MICRO_TRUST = [
  'Sem consulta ao SPC/Serasa',
  '100% Digital e Seguro',
  'Sem Taxas Ocultas',
  'Aprovação Rápida',
  'Dados Protegidos com LGPD',
];

function SimulationForm() {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Olá! Quero simular um Crédito Consignado CLT.\n\n` +
      `Nome: ${name}\n` +
      `Valor desejado: ${amount}\n` +
      `Telefone: ${phone}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.35 }}
      className="bg-white/8 backdrop-blur-md rounded-3xl p-8 border border-white/12 shadow-[0_8px_48px_rgba(0,0,0,0.2)] max-w-2xl mx-auto"
    >
      <h3 className="text-white font-black text-2xl text-center mb-2">
        Simule seu Crédito Agora
      </h3>
      <p className="text-white/55 text-sm text-center mb-8">
        Gratuito e sem compromisso · Resposta em minutos
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="text-white/65 text-xs font-semibold uppercase tracking-wider block mb-2">
            Seu nome completo
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="João da Silva"
            required
            className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white placeholder-white/35 focus:outline-none focus:border-[#D4AF37]/70 focus:bg-white/15 transition-all duration-200 text-sm"
          />
        </div>
        <div>
          <label className="text-white/65 text-xs font-semibold uppercase tracking-wider block mb-2">
            Valor desejado
          </label>
          <input
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="R$ 15.000"
            required
            className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white placeholder-white/35 focus:outline-none focus:border-[#D4AF37]/70 focus:bg-white/15 transition-all duration-200 text-sm"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="text-white/65 text-xs font-semibold uppercase tracking-wider block mb-2">
          Seu WhatsApp
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="(11) 99999-9999"
          required
          className="w-full px-4 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white placeholder-white/35 focus:outline-none focus:border-[#D4AF37]/70 focus:bg-white/15 transition-all duration-200 text-sm"
        />
      </div>

      <motion.button
        type="submit"
        className={`w-full py-4.5 rounded-2xl font-black text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
          sent
            ? 'bg-emerald-500 text-white'
            : 'bg-gradient-to-r from-[#D4AF37] to-[#F0D060] text-[#0A1F44] btn-glow-gold'
        }`}
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        {sent ? (
          <>
            <CheckCircle size={22} />
            Redirecionando para o WhatsApp…
          </>
        ) : (
          <>
            Simular Agora — É 100% Grátis
            <ArrowRight size={22} />
          </>
        )}
      </motion.button>

      <p className="text-white/30 text-xs text-center mt-4">
        Seus dados estão protegidos pela LGPD. Não enviamos spam.
      </p>
    </motion.form>
  );
}

export default function FinalCTA() {
  return (
    <section id="simulacao" className="py-28 bg-[#0A1F44] relative overflow-hidden">
      {/* Bg layers */}
      <div className="absolute inset-0 mesh-gradient opacity-80 pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none" />

      {/* Orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-600/8 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Top pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/25 text-[#D4AF37] text-sm font-bold">
            <Zap size={14} className="fill-[#D4AF37]" />
            Simule em menos de 2 minutos
          </span>
        </motion.div>

        {/* Headline */}
        <div className="text-center mb-6">
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl xl:text-6xl font-black text-white leading-[1.07] mb-6"
          >
            Pronto para realizar{' '}
            <br className="hidden sm:block" />
            seu{' '}
            <span className="text-gradient-gold">plano financeiro?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="text-white/60 text-xl max-w-2xl mx-auto leading-relaxed mb-14"
          >
            Milhares de trabalhadores CLT já realizaram seus objetivos com a MDV Soluções.
            Seja o próximo — sem burocracia, sem complicação.
          </motion.p>
        </div>

        {/* Form */}
        <SimulationForm />

        {/* Micro trust */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.55 }}
          className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-2"
        >
          {MICRO_TRUST.map((t) => (
            <div key={t} className="flex items-center gap-1.5 text-white/45 text-sm">
              <CheckCircle size={13} className="text-emerald-400/70" />
              {t}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

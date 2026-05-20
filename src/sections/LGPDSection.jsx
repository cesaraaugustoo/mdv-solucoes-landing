import { motion } from 'framer-motion';
import { Shield, Eye, BookOpen, CheckCircle2, Building2, Users } from 'lucide-react';

const ITEMS = [
  {
    icon: BookOpen,
    title: 'O que é a LGPD?',
    body: 'A LGPD, Lei nº 13.709/2018, estabelece regras claras sobre a coleta, armazenamento, processamento e compartilhamento de informações pessoais, garantindo que seus direitos como titular de dados sejam respeitados em todas as interações conosco.',
    gradient: 'from-blue-500 to-blue-700',
    glow: 'rgba(37,99,235,0.2)',
  },
  {
    icon: Eye,
    title: 'Transparência e Confiança',
    body: 'Valorizamos a transparência e estamos empenhados em fornecer total clareza sobre como seus dados são utilizados. Nossa Política de Privacidade detalha os tipos de informações que coletamos, como as utilizamos e os seus direitos.',
    gradient: 'from-indigo-500 to-indigo-700',
    glow: 'rgba(99,102,241,0.2)',
  },
  {
    icon: Shield,
    title: 'Nosso Compromisso',
    body: 'A MDV Soluções está comprometida em proteger sua privacidade e garantir o cumprimento das disposições da LGPD. Segurança, transparência e credibilidade vêm em primeiro lugar em cada atendimento.',
    gradient: 'from-emerald-500 to-emerald-700',
    glow: 'rgba(16,185,129,0.2)',
  },
  {
    icon: CheckCircle2,
    title: 'Ao Utilizar Nossos Serviços',
    body: 'Ao utilizar nossos serviços, você concorda com as práticas descritas em nossa Política de Privacidade. Estamos à disposição para esclarecer quaisquer dúvidas sobre como lidamos com suas informações.',
    gradient: 'from-violet-500 to-violet-700',
    glow: 'rgba(139,92,246,0.2)',
  },
  {
    icon: Building2,
    title: 'Quem Somos',
    body: 'Como correspondente bancário parceiro de diversas instituições financeiras, atuamos com agilidade e segurança. Trabalhamos com empréstimo consignado, crédito pessoal, refinanciamento, portabilidade e outros serviços para CLT, INSS e servidores públicos.',
    gradient: 'from-orange-500 to-orange-700',
    glow: 'rgba(249,115,22,0.2)',
  },
  {
    icon: Users,
    title: 'Nossa Estrutura',
    body: 'Com uma estrutura moderna e uma equipe altamente capacitada, a MDV Soluções busca entregar as melhores oportunidades de crédito, sempre pautada pela transparência, credibilidade e confiança em cada atendimento.',
    gradient: 'from-sky-500 to-sky-700',
    glow: 'rgba(14,165,233,0.2)',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function LGPDSection() {
  return (
    <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      {/* Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blue-100/60 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-indigo-100/50 blur-[70px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] text-sm font-semibold mb-5"
          >
            <Shield size={14} />
            Proteção de Dados · LGPD
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl xl:text-5xl font-black text-[#0A1F44] mb-5 leading-[1.1]"
          >
            Sua privacidade em{' '}
            <span className="text-gradient-blue">primeiro lugar</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018),
            garantimos total segurança e transparência no tratamento das suas informações.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                variants={cardVariant}
                className="group relative bg-white border border-gray-100 rounded-3xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden cursor-default"
              >
                {/* Hover wash */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500 rounded-3xl pointer-events-none`} />

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  style={{ boxShadow: `0 8px 20px ${item.glow}` }}
                >
                  <Icon size={20} className="text-white" />
                </div>

                <h3 className="text-[#0A1F44] font-bold text-[17px] mb-3 leading-snug group-hover:text-[#2563EB] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-[14px] leading-relaxed">
                  {item.body}
                </p>

                {/* Bottom accent */}
                <div className={`absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r ${item.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-gray-400 text-xs mt-10 max-w-3xl mx-auto leading-relaxed"
        >
          MDV Soluções é uma correspondente bancária devidamente registrada junto ao Banco Central do Brasil.
          As informações coletadas são tratadas conforme a Lei nº 13.709/2018 (LGPD) e protegidas com os mais
          altos padrões de segurança da informação.
        </motion.p>
      </div>
    </section>
  );
}

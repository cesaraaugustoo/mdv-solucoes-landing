import { motion } from 'framer-motion';
import { MessageCircle, HelpCircle } from 'lucide-react';
import Accordion from '../components/Accordion';
import Button from '../components/Button';
import { FAQ_ITEMS, WHATSAPP_URL } from '../data';

export default function FAQ() {
  return (
    <section id="faq" className="py-28 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-blue-50/70 blur-[80px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#2563EB]/10 mb-6"
          >
            <HelpCircle size={28} className="text-[#2563EB]" />
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] text-sm font-semibold mb-5"
          >
            Perguntas Frequentes
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl xl:text-5xl font-black text-[#0A1F44] mb-5"
          >
            Ainda tem{' '}
            <span className="text-gradient-blue">dúvidas?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18 }}
            className="text-gray-500 text-lg"
          >
            Respondemos as perguntas mais comuns sobre o crédito consignado CLT.
          </motion.p>
        </div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
        >
          <Accordion items={FAQ_ITEMS} />
        </motion.div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-[#F8FAFC] to-blue-50/50 border border-gray-100 text-center"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#25D366] to-[#128C7E] flex items-center justify-center mx-auto mb-4">
            <MessageCircle size={22} className="text-white" />
          </div>
          <h3 className="font-black text-[#0A1F44] text-xl mb-2">
            Não encontrou sua resposta?
          </h3>
          <p className="text-gray-500 text-[15px] mb-7 max-w-xs mx-auto">
            Fale diretamente com um de nossos especialistas. Resposta em minutos!
          </p>
          <Button
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="lg"
          >
            <MessageCircle size={20} />
            Falar com Especialista
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

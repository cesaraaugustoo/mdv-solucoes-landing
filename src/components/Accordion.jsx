import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={i}
            className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? 'border-[#2563EB]/30 shadow-[0_4px_24px_rgba(37,99,235,0.08)] bg-white'
                : 'border-gray-100 bg-white shadow-sm hover:shadow-md hover:border-gray-200'
            }`}
          >
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
            >
              <span
                className={`font-semibold text-base pr-6 transition-colors duration-200 ${
                  isOpen ? 'text-[#2563EB]' : 'text-[#0A1F44] group-hover:text-[#2563EB]'
                }`}
              >
                {item.question}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                  isOpen ? 'bg-[#2563EB] text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-[#2563EB]/10 group-hover:text-[#2563EB]'
                }`}
              >
                <ChevronDown size={18} />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
                >
                  <div className="px-6 pb-6">
                    <div className="h-px bg-gradient-to-r from-[#2563EB]/20 to-transparent mb-5" />
                    <p className="text-gray-600 leading-relaxed text-[15px]">{item.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

import { useState } from 'react';
import { Mail, MapPin, Instagram, Facebook, Linkedin, ExternalLink, Briefcase } from 'lucide-react';
import { WHATSAPP_URL } from '../data';
import WhatsAppIcon from '../components/WhatsAppIcon';
import LegalModal from '../components/LegalModal';

const FOOTER_LINKS = {
  Empresa: [
    { label: 'Sobre Nós', href: '#' },
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Nossos Diferenciais', href: '#diferenciais' },
    { label: 'Depoimentos', href: '#depoimentos' },
  ],
  'Crédito Consignado': [
    { label: 'Consignado CLT', href: '#' },
    { label: 'Simular Agora', href: '#simulacao' },
    { label: 'Perguntas Frequentes', href: '#faq' },
    { label: 'Documentos Necessários', href: '#faq' },
  ],
  Institucional: [
    { label: 'Política de Privacidade', modal: 'privacy' },
    { label: 'Termos de Uso', modal: 'terms' },
  ],
};

const SOCIAL = [
  { Icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/mdv.solucoes?igsh=MWNncHRsOGJrcXp6dw==' },
  { Icon: Facebook, label: 'Facebook', href: '#' },
  { Icon: Linkedin, label: 'LinkedIn', href: '#' },
];

function Logo() {
  return (
    <div className="flex items-center">
      <div className="relative">
        <div className="absolute inset-0 bg-white rounded-xl shadow-lg" />
        <img
          src="/LOGO.png"
          alt="MDV Soluções"
          className="relative h-[67.2px] w-auto object-contain opacity-90"
        />
      </div>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);

  const openModal = (type) => {
    setModalType(type);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType(null);
  };

  return (
    <>
      <footer className="bg-[#060F22] text-white relative overflow-hidden">
        {/* Subtle top border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 pt-16 pb-14 border-b border-white/6">

            {/* Brand column */}
            <div>
              <Logo />
              <p className="text-white/40 text-sm leading-relaxed mt-6 mb-8 max-w-[260px]">
                Especialistas em Crédito Consignado CLT.
                Oferecemos as melhores condições do mercado com
                segurança, transparência e agilidade incomparáveis.
              </p>

              {/* Contact */}
              <div className="space-y-3.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/45 hover:text-white text-sm transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-[#25D366]/20 flex items-center justify-center transition-colors flex-shrink-0">
                    <WhatsAppIcon size={14} />
                  </div>
                  (31) 97510-6562
                </a>

                <a
                  href="mailto:contato@mdvsolucoes.com.br"
                  className="flex items-center gap-3 text-white/45 hover:text-white text-sm transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-blue-500/20 flex items-center justify-center transition-colors flex-shrink-0">
                    <Mail size={14} />
                  </div>
                  contato@mdvsolucoes.com.br
                </a>

                <div className="flex items-center gap-3 text-white/40 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                    <MapPin size={14} />
                  </div>
                  Belo Horizonte, MG — Brasil
                </div>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(FOOTER_LINKS).map(([cat, links]) => (
              <div key={cat}>
                <h4 className="text-white font-bold text-xs uppercase tracking-[0.15em] mb-5">
                  {cat}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.modal ? (
                        <button
                          onClick={() => openModal(link.modal)}
                          className="text-white/40 hover:text-white text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block text-left cursor-pointer"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          target={link.target || '_self'}
                          rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                          className="text-white/40 hover:text-white text-sm transition-colors duration-200 hover:translate-x-0.5 inline-block"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="py-7 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="text-white/30 text-xs text-center sm:text-left space-y-1">
              <p>
                © {year} MDV Soluções. Todos os direitos reservados.
                CNPJ: 60.818.759/0001-08
              </p>
              <p>
                <a
                  href="https://www.mdvsolucoes.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white/60 transition-colors inline-flex items-center gap-1"
                >
                  www.mdvsolucoes.com.br
                  <ExternalLink size={10} />
                </a>
              </p>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2">
              {SOCIAL.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/12 border border-white/5 hover:border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Trabalhe Conosco */}
          <div className="py-6 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#2563EB]/20 flex items-center justify-center flex-shrink-0">
                <Briefcase size={15} className="text-[#2563EB]" />
              </div>
              <div>
                <p className="text-white/80 text-sm font-semibold">Trabalhe Conosco</p>
                <p className="text-white/35 text-xs">Faça parte do nosso time</p>
              </div>
            </div>
            <a
              href="mailto:rh@mdvsolucoes.com.br"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#2563EB]/15 hover:bg-[#2563EB]/30 border border-[#2563EB]/25 hover:border-[#2563EB]/50 text-[#2563EB] text-sm font-semibold transition-all duration-200"
            >
              <Mail size={14} />
              rh@mdvsolucoes.com.br
            </a>
          </div>

          {/* Legal disclaimer */}
          <div className="pb-8 border-t border-white/4 pt-5">
            <p className="text-white/20 text-[11px] leading-relaxed max-w-4xl">
              MDV Soluções é uma correspondente bancária devidamente registrada junto ao Banco Central do Brasil.
              As taxas e condições apresentadas são meramente ilustrativas e sujeitas à análise de crédito, margem
              consignável disponível e políticas dos bancos parceiros. Informações protegidas pela Lei nº 13.709/2018 (LGPD).
            </p>
          </div>
        </div>
      </footer>

      <LegalModal isOpen={modalOpen} onClose={closeModal} type={modalType} />
    </>
  );
}

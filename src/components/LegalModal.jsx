import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, FileText, ChevronRight, BookOpen } from 'lucide-react';

// ─── Content ──────────────────────────────────────────────────────────────────

const PRIVACY_CONTENT = {
  title: 'Política de Privacidade',
  icon: Shield,
  updated: 'Última atualização: Janeiro de 2026',
  sections: [
    {
      heading: null,
      body: `A MDV Soluções, pessoa jurídica de direito privado, com sede em Belo Horizonte/MG, inscrita no CNPJ nº 60.818.759/0001-08, leva a sério a sua privacidade e zela pela segurança e proteção dos dados de seus clientes, parceiros, fornecedores e usuários ("Usuários" ou "você") dos canais digitais, incluindo o site http://mdvsolucoes.com.br/, aplicativos e demais plataformas de atendimento ("Loja").\n\nEsta Política de Privacidade tem como objetivo informá-lo sobre como utilizamos, tratamos e divulgamos os dados pessoais coletados durante a sua navegação na Loja e durante a sua interação conosco. Ao acessar a Loja, enviar comunicações ou fornecer qualquer tipo de dado pessoal, você declara estar ciente e de acordo com os termos aqui estabelecidos.`,
    },
    {
      heading: '1. Definições',
      items: [
        { term: 'Dados Pessoais', desc: 'Informações que identificam ou podem identificar uma pessoa física, como nome, CPF, data de nascimento, endereço IP, etc.' },
        { term: 'Dados Pessoais Sensíveis', desc: 'Dados que revelem origem racial ou étnica, convicções religiosas, opiniões políticas, filiação sindical, dados de saúde, vida sexual, genéticos ou biométricos.' },
        { term: 'Tratamento de Dados Pessoais', desc: 'Toda operação com dados, como coleta, armazenamento, uso, compartilhamento, exclusão, etc.' },
        { term: 'Leis de Proteção de Dados', desc: 'Lei nº 13.709/18 (Lei Geral de Proteção de Dados – LGPD) e demais normas aplicáveis.' },
      ],
    },
    {
      heading: '2. Coleta de Dados Pessoais',
      subsections: [
        {
          label: 'A) Fornecidos por você:',
          bullets: [
            'Nome, sobrenome, telefone, e-mail, endereço, cidade, Estado.',
            'Informações inseridas em formulários de contato, atendimento ou contratação de serviços.',
          ],
        },
        {
          label: 'B) Coletados automaticamente:',
          bullets: [
            'Endereço IP, localização, tipo de navegador, idioma, dispositivo utilizado.',
            'Informações de navegação, como páginas visitadas, tempo de acesso, cliques e interações.',
            'Cookies, web beacons e tecnologias similares.',
          ],
        },
        {
          label: 'C) Dados Anônimos ou Agregados:',
          bullets: [
            'Utilizamos dados anonimizados para análises estatísticas e melhorias de navegação.',
          ],
        },
      ],
    },
    {
      heading: '3. Uso dos Dados Pessoais',
      body: 'Utilizamos os dados coletados para as seguintes finalidades:',
      bullets: [
        'Processar e viabilizar serviços contratados',
        'Atendimento e suporte ao cliente',
        'Marketing, comunicação e personalização de ofertas',
        'Segurança e prevenção de fraudes',
        'Cumprimento de obrigações legais e regulatórias',
      ],
    },
    {
      heading: '4. Cookies',
      body: 'Utilizamos cookies e tecnologias similares para melhorar a experiência de navegação, personalizar conteúdo e analisar o tráfego. Você pode desabilitar os cookies nas configurações do seu navegador, porém isso pode afetar algumas funcionalidades do site.',
    },
    {
      heading: '5. Direitos do Usuário',
      body: 'Em conformidade com a LGPD, você tem o direito de solicitar:',
      bullets: [
        'Acesso aos seus dados pessoais',
        'Correção de dados incompletos, inexatos ou desatualizados',
        'Exclusão dos dados desnecessários ou excessivos',
        'Revogação do consentimento a qualquer momento',
        'Portabilidade dos dados a outro fornecedor',
      ],
    },
    {
      heading: 'Contato',
      body: 'Para exercer seus direitos ou esclarecer dúvidas sobre esta Política, entre em contato:\n\n📧 contato@mdvsolucoes.com.br',
    },
  ],
};

const TERMS_CONTENT = {
  title: 'Termos de Uso',
  icon: FileText,
  updated: 'Vigência: Janeiro de 2026',
  sections: [
    {
      heading: null,
      body: 'Bem-vindo ao site da MDV Soluções. Ao acessar e utilizar este site, você concorda com os presentes Termos de Uso. Leia-os com atenção antes de continuar.',
    },
    {
      heading: '1. Aceite dos Termos',
      body: 'Ao utilizar nosso site, você declara ter lido, compreendido e concordado com todos os termos e condições aqui estabelecidos. Caso não concorde, por favor, não utilize nossos serviços digitais.',
    },
    {
      heading: '2. Uso do Site',
      bullets: [
        'O uso do site é permitido exclusivamente para finalidades legais e legítimas.',
        'É proibido qualquer uso indevido, como tentativas de acesso não autorizado, disseminação de vírus ou conteúdo malicioso.',
        'Não é permitido reproduzir, distribuir ou modificar qualquer conteúdo sem autorização prévia por escrito.',
        'Nos reservamos o direito de suspender ou encerrar o acesso em caso de violação destes termos.',
      ],
    },
    {
      heading: '3. Propriedade Intelectual',
      body: 'Todo o conteúdo disponibilizado neste site — incluindo textos, imagens, logotipos, layout, código-fonte e materiais visuais — é de propriedade exclusiva da MDV Soluções e está protegido pela legislação de propriedade intelectual vigente. A reprodução não autorizada é expressamente proibida.',
    },
    {
      heading: '4. Responsabilidade',
      body: 'A MDV Soluções não se responsabiliza por:',
      bullets: [
        'Danos decorrentes do mau uso do site por parte do usuário.',
        'Indisponibilidade temporária do serviço por motivos de manutenção ou falhas técnicas.',
        'Conteúdo de sites de terceiros acessados por links presentes em nossa plataforma.',
        'Imprecisões em informações fornecidas por terceiros.',
      ],
    },
    {
      heading: '5. Alterações nos Termos',
      body: 'A MDV Soluções reserva-se o direito de alterar estes Termos de Uso a qualquer momento, sem aviso prévio. As alterações entram em vigor imediatamente após a publicação. Recomendamos que você revise periodicamente esta página.',
    },
    {
      heading: 'Contato',
      body: 'Em caso de dúvidas sobre estes Termos de Uso, entre em contato conosco:\n\n📧 contato@mdvsolucoes.com.br',
    },
  ],
};

const LGPD_CONTENT = {
  title: 'Cartilha LGPD',
  icon: BookOpen,
  updated: 'Lei nº 13.709/2018',
  sections: [
    {
      heading: null,
      body: 'Bem-vindo à MDV Soluções, sua parceira confiável em soluções financeiras. Em conformidade com as diretrizes estabelecidas pela Lei Geral de Proteção de Dados (LGPD), estamos comprometidos em proteger a sua privacidade e garantir a segurança dos seus dados pessoais.',
    },
    {
      heading: 'O que é a LGPD?',
      body: 'A LGPD, Lei nº 13.709/2018, estabelece regras claras sobre a coleta, armazenamento, processamento e compartilhamento de informações pessoais, garantindo que seus direitos como titular de dados sejam respeitados em todas as interações conosco.',
    },
    {
      heading: 'Transparência e Confiança',
      body: 'Na MDV Soluções, valorizamos a transparência e a confiança, e estamos empenhados em fornecer total clareza sobre como seus dados são utilizados. Nossa Política de Privacidade detalha os tipos de informações que coletamos, como as utilizamos e os seus direitos em relação aos seus dados pessoais.',
    },
    {
      heading: 'Ao Utilizar Nossos Serviços',
      body: 'Ao utilizar nossos serviços, você concorda com as práticas descritas em nossa Política de Privacidade. Estamos à disposição para esclarecer quaisquer dúvidas que você possa ter sobre como lidamos com suas informações.',
    },
    {
      heading: 'Nosso Compromisso',
      body: 'A MDV Soluções está comprometida em proteger sua privacidade e garantir o cumprimento das disposições da LGPD. Agradecemos a confiança depositada em nossa empresa ao escolher nossos serviços para suas necessidades financeiras.\n\nSeja bem-vindo à MDV Soluções, onde segurança, transparência e credibilidade vêm em primeiro lugar.',
    },
    {
      heading: 'Quem Somos',
      body: 'Como correspondente bancário parceiro de diversas instituições financeiras, a MDV Soluções atua oferecendo soluções de crédito com agilidade, segurança e atendimento especializado. Trabalhamos com produtos financeiros voltados para aposentados e pensionistas do INSS, servidores públicos, trabalhadores CLT e demais perfis elegíveis, oferecendo modalidades como empréstimo consignado, crédito pessoal, refinanciamento, portabilidade e outros serviços financeiros.',
    },
    {
      heading: 'Nossa Estrutura',
      body: 'Com uma estrutura moderna e uma equipe altamente capacitada, a MDV Soluções busca entregar as melhores oportunidades de crédito, sempre pautada pela transparência, credibilidade e confiança em cada atendimento.',
    },
  ],
};

// ─── Section renderers ────────────────────────────────────────────────────────

function Section({ section }) {
  return (
    <div className="mb-7 last:mb-0">
      {section.heading && (
        <h3 className="flex items-center gap-2 text-[#0A1F44] font-bold text-base mb-3">
          <span className="w-1 h-5 rounded-full bg-gradient-to-b from-[#2563EB] to-[#123D91] flex-shrink-0" />
          {section.heading}
        </h3>
      )}

      {section.body && (
        <p className="text-gray-600 text-[15px] leading-relaxed whitespace-pre-line mb-3">
          {section.body}
        </p>
      )}

      {/* Definition items */}
      {section.items && (
        <div className="space-y-3">
          {section.items.map((item) => (
            <div key={item.term} className="flex gap-3 p-3.5 rounded-xl bg-[#F8FAFC] border border-gray-100">
              <ChevronRight size={15} className="text-[#2563EB] mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold text-[#0A1F44] text-sm">{item.term}: </span>
                <span className="text-gray-600 text-sm">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Subsections (A, B, C...) */}
      {section.subsections && (
        <div className="space-y-4">
          {section.subsections.map((sub) => (
            <div key={sub.label}>
              <p className="text-[#0A1F44] font-semibold text-sm mb-2">{sub.label}</p>
              <ul className="space-y-1.5 pl-1">
                {sub.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-gray-600 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Bullet list */}
      {section.bullets && !section.subsections && (
        <ul className="space-y-2 mt-1">
          {section.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5 text-gray-600 text-[15px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 flex-shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 24 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 16,
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
  },
};

export default function LegalModal({ isOpen, onClose, type }) {
  const content = type === 'privacy' ? PRIVACY_CONTENT : type === 'lgpd' ? LGPD_CONTENT : TERMS_CONTENT;
  const Icon = content?.icon;

  // ESC to close
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && content && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-[#0A1F44]/75 backdrop-blur-sm"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          {/* Modal card */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={content.title}
            className="relative w-full max-w-2xl max-h-[90vh] sm:max-h-[85vh] bg-white rounded-3xl shadow-[0_32px_80px_rgba(10,31,68,0.35)] flex flex-col overflow-hidden"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div className="flex-shrink-0 flex items-center justify-between px-7 py-6 border-b border-gray-100 bg-gradient-to-r from-[#F8FAFC] to-white">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#123D91] flex items-center justify-center shadow-[0_4px_16px_rgba(37,99,235,0.3)] flex-shrink-0">
                  {Icon && <Icon size={20} className="text-white" />}
                </div>
                <div>
                  <h2 className="text-[#0A1F44] font-black text-lg leading-tight">
                    {content.title}
                  </h2>
                  <p className="text-gray-400 text-xs mt-0.5">{content.updated}</p>
                </div>
              </div>

              <button
                onClick={onClose}
                aria-label="Fechar"
                className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-all duration-200 flex-shrink-0 ml-4"
              >
                <X size={17} />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-7 py-7 scroll-smooth">
              <div className="space-y-1">
                {content.sections.map((section, i) => (
                  <Section key={i} section={section} />
                ))}
              </div>

              {/* Bottom gradient fade hint */}
              <div className="h-4" />
            </div>

            {/* Footer */}
            <div className="flex-shrink-0 px-7 py-4 border-t border-gray-100 bg-[#F8FAFC] flex items-center justify-between gap-4">
              <p className="text-gray-400 text-xs">
                MDV Soluções — CNPJ 60.818.759/0001-08
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#123D91] text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Entendi
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

# MDV Soluções — Landing Page Premium

Landing page de alta conversão para a **MDV Soluções**, especializada em **Crédito Consignado CLT**.

## Stack Tecnológica

| Tecnologia | Versão | Uso |
|---|---|---|
| **React** | 18.3 | UI declarativa |
| **Vite** | 5.3 | Build & dev server |
| **TailwindCSS** | 3.4 | Estilização utilitária |
| **Framer Motion** | 11.3 | Animações premium |
| **Lucide React** | 0.400 | Ícones modernos |

---

## Início Rápido

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
cd mdv-landing
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Acesse: `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

A build final fica em `/dist` — pronta para deploy.

### Preview da Build

```bash
npm run preview
```

---

## Estrutura do Projeto

```
mdv-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                # Imagens e recursos estáticos
│   ├── components/            # Componentes reutilizáveis
│   │   ├── Navbar.jsx         # Navbar sticky responsiva
│   │   ├── Button.jsx         # Sistema de botões com variantes
│   │   ├── AnimatedCounter.jsx # Contador animado on-scroll
│   │   ├── Accordion.jsx      # FAQ accordion premium
│   │   └── FloatingWhatsApp.jsx # FAB WhatsApp flutuante
│   ├── data/
│   │   └── index.js           # Todos os dados e conteúdo
│   ├── hooks/
│   │   ├── useScrollAnimation.js # Hook useInView
│   │   └── useCounter.js      # Hook contador numérico
│   ├── sections/              # Seções da landing page
│   │   ├── Hero.jsx           # Hero com card financeiro animado
│   │   ├── Benefits.jsx       # 6 cards de benefícios
│   │   ├── HowItWorks.jsx     # Timeline 4 etapas
│   │   ├── Differentials.jsx  # Stats + diferenciais
│   │   ├── Testimonials.jsx   # Grid de depoimentos
│   │   ├── FAQ.jsx            # Accordion perguntas frequentes
│   │   ├── FinalCTA.jsx       # Formulário de simulação
│   │   └── Footer.jsx         # Rodapé completo
│   ├── App.jsx
│   ├── index.css              # TailwindCSS + custom utilities
│   └── main.jsx
├── index.html                 # SEO + Open Graph + Fontes
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## Personalização

### 1. WhatsApp (OBRIGATÓRIO)

Edite `src/data/index.js`:

```js
export const WHATSAPP_NUMBER = '5511999999999'; // Formato: código do país + DDD + número
```

### 2. Conteúdo e Copy

Todos os textos, dados e configurações ficam em `src/data/index.js`:

- `STATS` — Métricas da empresa (contadores animados)
- `BENEFITS` — Cards de benefícios
- `STEPS` — Etapas do processo
- `DIFFERENTIALS` — Diferenciais da empresa
- `TESTIMONIALS` — Depoimentos de clientes
- `FAQ_ITEMS` — Perguntas e respostas

### 3. Identidade Visual

Edite `tailwind.config.js` para ajustar a paleta:

```js
colors: {
  navy: { 900: '#0A1F44', 700: '#123D91', ... },
  gold: { DEFAULT: '#D4AF37', light: '#F0D060' },
}
```

### 4. Logo

O logo atual é baseado na letra "M" com CSS puro. Para substituir:
1. Adicione sua logo em `src/assets/logo.svg`
2. Importe e substitua o componente `Logo` em `Navbar.jsx` e `Footer.jsx`

---

## Seções

| # | Seção | Descrição |
|---|---|---|
| 1 | **Hero** | Headline + CTAs + Card financeiro animado + Particles |
| 2 | **Benefits** | 6 cards com ícones coloridos, hover effects |
| 3 | **How It Works** | Timeline 4 etapas em seção escura |
| 4 | **Differentials** | Counters animados + diferenciais + card simulação |
| 5 | **Testimonials** | 6 depoimentos em grid + barra de métricas |
| 6 | **FAQ** | Accordion premium com animações |
| 7 | **Final CTA** | Formulário de simulação → abre WhatsApp |
| 8 | **Footer** | Links, contatos, redes sociais, disclaimer |

---

## Deploy

### Vercel (Recomendado)

```bash
npx vercel --prod
```

### Netlify

```bash
npm run build
# Arraste a pasta /dist para o Netlify
```

### Servidor Apache/Nginx

```bash
npm run build
# Copie /dist para o diretório público do servidor
```

---

## SEO

O `index.html` já inclui:
- Meta tags completas (title, description, keywords)
- Open Graph (Facebook, LinkedIn)
- Twitter Card
- Canonical URL
- Preconnect para Google Fonts

Para ativar, substitua os URLs placeholder pelo domínio real:
```html
<meta property="og:url" content="https://www.mdvsolucoes.com.br/" />
```

---

## Checklist Pré-Launch

- [ ] Atualizar `WHATSAPP_NUMBER` em `src/data/index.js`
- [ ] Atualizar emails em `Footer.jsx`
- [ ] Atualizar CNPJ real no `Footer.jsx`
- [ ] Substituir URLs do Open Graph no `index.html`
- [ ] Adicionar logo real (se houver)
- [ ] Criar imagem OG (`/public/og-image.jpg`) — 1200×630px
- [ ] Verificar textos e copys com cliente
- [ ] Configurar Google Analytics / Meta Pixel
- [ ] Configurar domínio `www.mdvsolucoes.com.br`

---

Desenvolvido com tecnologia premium para **conversão máxima**.

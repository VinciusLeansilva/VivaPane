# 🥖 Viva Pane Panificadora — Aplicação Web Completa

Aplicação web moderna, responsiva (Mobile-First) e focada em conversão desenvolvida para a **Viva Pane Panificadora** (Bairro Itinga, Araquari - SC, próximo ao Mercado Delcídio Albino).

## ✨ O que este projeto unifica
1. **Site Institucional & Cardápio Interativo (`/`)** — Header glassmorphism, Hero acolhedora, Categorias da Fornada, Cardápio com busca em tempo real e abas de filtro, Galeria estilo Instagram (`@vivapanepanificadora`) com lightbox modal, Sobre Nós, Carrossel de Depoimentos (Swiper.js) e Localização com Google Maps Embed + botões Google Maps e Waze.
2. **Landing Page de Alta Conversão (`/encomendas`)** — Estruturada no modelo **AIDA** sem distrações de navegação, focada 100% em fechar encomendas de Kits de Café, Bolos Festivos e Centos de Salgados pelo WhatsApp.
3. **Montador de Pedido / Carrinho Lateral Unificado (`OrderDrawer`)** — Compartilhado entre `/` e `/encomendas` via **Zustand** com persistência no `localStorage`, cálculo automático, escolha entre *Retirada no Balcão (Itinga - Próx. ao Albino)* ou *Consultar Entrega em Araquari/Itinga*, validação e geração automática de mensagem formatada na API do WhatsApp (`wa.me`).

---

## 🛠️ Stack Tecnológica
- **React 18 + Vite 6 + TypeScript**
- **Tailwind CSS** (Paleta artesanal Viva Pane: Marrom Café `#3E2723`, Dourado Trigo `#D4A359`, Creme Manteiga `#FAF6F0`, Terracota Suave `#B85D3B`, Texto `#1F1A17`)
- **React Router DOM** (`/` e `/encomendas`)
- **Zustand** (`persist` middleware em `localStorage`)
- **Framer Motion** (transições suaves, drawer animado, acordeão FAQ e modais)
- **Fraunces** e **Plus Jakarta Sans** servidas pelo próprio site
- **Swiper.js** (carrossel responsivo de depoimentos)
- **Lucide React** (ícones)
- **SEO Técnico & Local**: Meta tags completas, Open Graph e Schema.org JSON-LD (`Bakery`) em `index.html`.

---

## 🚀 Como Instalar e Executar Localmente

No terminal, acesse a pasta do projeto e rode:

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Gerar build de produção otimizado
npm run build

# 4. Visualizar build de produção localmente
npm run preview

# 5. Rodar os testes
npm test
```

---

## 📝 Guia Rápido de Personalização (Preços, Fotos e WhatsApp)

### 1. Alterar Número do WhatsApp, Endereço Exato e Horários
Abra o arquivo [`src/config/business.ts`](./src/config/business.ts):
- **`whatsappNumber`**: Coloque apenas dígitos com DDI `55` + DDD `47` (ex.: `'5547991234567'`).
- **`whatsappDisplay`**: Texto exibido na tela (ex.: `'(47) 99123-4567'`).
- **`streetAddress`**: Preencha a rua e o número exato no Bairro Itinga.
- **`hoursSummary` / `hoursList`**: Ajuste os horários de Segunda a Sábado e Domingos/Feriados.
- Os dados estruturados do Google são gerados a partir deste arquivo.

### 2. Alterar Preços, Descrições e Kits de Encomenda
Abra o arquivo [`src/data/catalog.ts`](./src/data/catalog.ts):
- **`MENU_PRODUCTS`**: Lista completa de itens do cardápio diário (`price`, `name`, `description`, `unitLabel`, `category`).
- **`SPECIAL_KITS`**: Os 4 kits/combos em destaque da página `/encomendas` (`price`, `includes`, `serves`, `badge`).
- **`ENCOMENDAS_FAQS`** e **`TESTIMONIALS`**: Perguntas frequentes e avaliações de clientes (use só depoimentos reais; vazio, a seção não aparece).

### 3. Trocar Fotos Pelas Fotos Oficiais do `@vivapanepanificadora`
- Todas as fotos do projeto estão marcadas com o comentário **`// TROCAR FOTO`** em [`src/data/catalog.ts`](./src/data/catalog.ts) (e na tag `og:image` em [`index.html`](./index.html)).
- Para usar fotos próprias salvas no projeto:
  1. Crie uma pasta `public/fotos/` e coloque suas imagens lá (ex.: `public/fotos/cuca-banana.jpg`).
  2. Em `src/data/catalog.ts`, substitua a URL por `'/fotos/cuca-banana.jpg'`.

### 4. Publicar pelo painel `/admin`
O painel guarda as edições como **rascunho** no navegador. O botão **Publicar no site** leva tudo para os clientes, sem novo deploy.

**Ativar (uma única vez, na Hostinger):**
1. Abra o Gerenciador de Arquivos e entre em `domains/<endereço-do-site>/`, a pasta que **contém** `public_html`.
2. Crie a pasta `viva-pane-data` e, dentro dela, o arquivo `senha.txt` com uma senha de pelo menos 12 caracteres.
3. Entre em `/admin` com essa senha. O arquivo passa a guardar só a versão criptografada.

Esqueceu a senha? Escreva uma nova em `senha.txt`.

- Conteúdo, fotos e as 20 últimas publicações (`historico/`) ficam em `viva-pane-data`, que os deploys não tocam.
- Depois da primeira publicação, o conteúdo do painel vale mais que `business.ts` e `catalog.ts`.
- `npm run dev` não executa PHP: nele o painel funciona só como rascunho local.

### 5. Aplicativo instalável
No celular, o site pode ser instalado como app e abre mesmo sem internet (o envio do pedido precisa de conexão).

- Nome, cores e atalhos: [`public/manifest.webmanifest`](./public/manifest.webmanifest). Ícones e imagem de compartilhamento: `public/marca/`.
- O service worker ([`build/service-worker.js`](./build/service-worker.js)) recebe uma versão nova a cada build e nunca guarda o painel nem a API.

### 6. Domínio próprio
Ao conectar um domínio, atualize `SITE_URL` em [`src/config/pages.ts`](./src/config/pages.ts).

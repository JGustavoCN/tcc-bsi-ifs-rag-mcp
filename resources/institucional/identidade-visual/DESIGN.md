---
version: 2.1.0
name: Partiu IF & Gerador de Atividades Design Token System (Enterprise SSOT)
description: Fonte Única de Verdade (SSOT) de Design Tokens, Governança Institucional e Componentes UI para o Portal Partiu IF e Gerador de Atividades Pedagógicas (IFS/MEC).

design_principles:
  - clareza
  - acessibilidade
  - consistencia
  - institucionalidade
  - performance
  - mobile_first
  - print_first
  - escalabilidade
  - previsibilidade
  - reutilizacao

naming_convention:
  foundation_example: "foundation.colors.gray.100"
  semantic_example: "semantic.surface.default"
  text_example: "semantic.text.primary"
  component_bg_example: "component.button.primary.background"
  component_hover_example: "component.button.primary.hover"
  component_card_example: "component.card.surface"
  pattern_example: "pattern.dashboard.sidebar"

brand_guidelines:
  governance:
    name: "Manual de Identidade Visual Partiu IF & Padrão Digital Gov.br / IFS"
    typography: "Rawline (Gov.br)"
    official_colors:
      primary: "#359830"      # Verde IFS
      secondary: "#F27405"    # Laranja Partiu IF
      danger: "#C90C0F"       # Vermelho IFS
    clear_space: "Proporção igual à altura da letra 'P' ou margem mínima de 16px em redor do logotipo"
    minimum_reduction: "Web: 120px de largura; Impresso: 25mm de largura"
    background_applications:
      light_backgrounds: "Versão colorida padrão ou monocromática sobre fundo claro"
      dark_backgrounds: "Box/Container branco obrigatório com cantos suavizados e área de proteção mantida"
    institutional_signature: "Base de Apoio -> Partiu IF -> IFS -> FUNCERN -> MEC / Governo Federal"

foundation:
  colors:
    brand:
      primary: "#359830"
      primary_dark: "#20681c"
      secondary: "#F27405"
      secondary_dark: "#d96604"
      danger: "#C90C0F"
      danger_dark: "#a30a0c"
    gray:
      0: "#FFFFFF"
      50: "#F8FAFC"
      100: "#F1F5F9"
      200: "#E2E8F0"
      300: "#CBD5E1"
      400: "#94A3B8"
      500: "#64748B"
      600: "#475569"
      700: "#334155"
      800: "#1E293B"
      900: "#0F172A"
    subjects:
      mathematics: "#2563EB"
      portuguese: "#16A34A"
      science: "#9333EA"
      supplementary: "#D97706"
    charts:
      blue: "#2563EB"
      green: "#16A34A"
      orange: "#F27405"
      red: "#DC2626"
      purple: "#9333EA"
      cyan: "#0891B2"

  typography:
    family:
      sans: "'rawline', sans-serif"
      heading: "'rawline', sans-serif"

  spacing:
    0: "0px"
    2: "2px"
    4: "4px"
    8: "8px"
    12: "12px"
    16: "16px"
    20: "20px"
    24: "24px"
    32: "32px"
    40: "40px"
    48: "48px"
    64: "64px"
    80: "80px"
    96: "96px"

  radius:
    none: "0px"
    xs: "4px"
    sm: "8px"
    md: "12px"
    lg: "16px"
    xl: "24px"
    full: "9999px"

  elevation:
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)"
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"

  motion:
    duration:
      fast: "150ms"
      normal: "250ms"
      slow: "400ms"
    easing:
      standard: "cubic-bezier(.2,.0,.0,1)"
      entrance: "cubic-bezier(.16,1,.3,1)"
      exit: "cubic-bezier(.7,0,.84,0)"

  opacity:
    disabled: 0.38
    hover: 0.08
    focus: 0.12
    selected: 0.16

  z_index:
    base: 0
    dropdown: 100
    sticky: 200
    overlay: 300
    modal: 400
    toast: 500
    tooltip: 600

  layout:
    columns: 12
    gutter: 24
    max_width:
      xl: 1280
      2xl: 1440

  breakpoints:
    xs: 480
    sm: 640
    md: 768
    lg: 1024
    xl: 1280
    2xl: 1536

semantic:
  light:
    background: "{foundation.colors.gray.50}"
    surface: "{foundation.colors.gray.0}"
    card: "{foundation.colors.gray.0}"
    surface_container: "{foundation.colors.gray.100}"
    text:
      primary: "{foundation.colors.gray.900}"
      secondary: "{foundation.colors.gray.600}"
      muted: "{foundation.colors.gray.500}"
      inverse: "{foundation.colors.gray.0}"
    border:
      subtle: "{foundation.colors.gray.200}"
      default: "{foundation.colors.gray.300}"

  dark:
    background: "#0B1220"
    surface: "#111827"
    card: "{foundation.colors.gray.800}"
    surface_container: "{foundation.colors.gray.800}"
    text:
      primary: "{foundation.colors.gray.50}"
      secondary: "{foundation.colors.gray.300}"
      muted: "{foundation.colors.gray.400}"
      inverse: "{foundation.colors.gray.900}"
    border:
      subtle: "{foundation.colors.gray.700}"
      default: "{foundation.colors.gray.600}"

  states:
    success:
      bg: "#DCFCE7"
      fg: "#166534"
      border: "#86EFAC"
    warning:
      bg: "#FEF3C7"
      fg: "#92400E"
      border: "#FDE047"
    error:
      bg: "#FEE2E2"
      fg: "#B91C1C"
      border: "#FCA5A5"
    info:
      bg: "#DBEAFE"
      fg: "#1D4ED8"
      border: "#93C5FD"

assets:
  logos:
    light: "default"
    dark: "default-on-white-container"
  illustrations:
    empty_states: "/images/illustrations/empty/"
  icons:
    system: "lucide-react"
  file_types:
    pdf: "#DC2626"
    word: "#2563EB"
    zip: "#D97706"
    external: "#9333EA"

components:
  button:
    variants: [primary, secondary, neutral, outline, danger, ghost]
    states: [default, hover, focus, focus-visible, pressed, disabled, loading]
  card:
    variants: [default, interactive, dark-container, outline]
  input:
    variants: [default, error, success]
    states: [default, hover, focus, focus-visible, disabled, read-only]
  textarea:
    variants: [default, error]
  select:
    variants: [default, multi-select]
  checkbox:
    states: [unchecked, checked, indeterminate, disabled]
  radio:
    states: [unchecked, checked, disabled]
  switch:
    states: [off, on, disabled]
  badge:
    variants: [brand, subject, state, outline]
  chip:
    variants: [filter, removable, selectable]
  alert:
    variants: [info, success, warning, error]
  dialog:
    types: [modal, confirmation, alert]
  drawer:
    positions: [left, right, bottom]
  accordion:
    states: [collapsed, expanded]
  tabs:
    variants: [line, pill, enclosed]
  breadcrumb:
    separator: "/"
  pagination:
    types: [numbered, simple, load-more]
  avatar:
    sizes: [xs, sm, md, lg, xl]
  table:
    features: [striped, borderless, hoverable, compact]
  skeleton:
    animations: [pulse, wave]
  tooltip:
    positions: [top, bottom, left, right]
  toast:
    positions: [top-right, bottom-right, bottom-center]
  empty_state:
    types: [no_results, no_activities, no_users]
  progress:
    types: [linear, circular]
  spinner:
    sizes: [sm, md, lg]
  file_card:
    types: [pdf, docx, zip, external]
  search_bar:
    types: [global, filter]
  command_palette:
    shortcuts: [navigation, actions]
  timeline:
    types: [revisions, activity_history]
  stepper:
    types: [form_wizard, activity_creator]
  data_list:
    types: [mobile_cards, compact_rows]
  stat_card:
    types: [kpi, metric_counter]
---

# Design System Enterprise Foundation — Partiu IF & Gerador de Atividades

## 1. Princípios de Design (Design Principles)

Os princípios orientam todas as decisões de interface e experiência de usuário no ecossistema **Partiu IF**:

1. **Clareza (Clarity):** Conteúdo focado no aprendizado, reduzindo ruído visual e priorizando legibilidade.
2. **Acessibilidade (Accessibility):** Conformidade estrita com WCAG 2.2 AA (foco visível, suporte a leitores de tela e contraste elevado).
3. **Consistência (Consistency):** Uso rigoroso da escala de tokens para comportamento previsível em todas as telas.
4. **Institucionalidade (Institutional Identity):** Fidelidade às normas oficiais do Instituto Federal de Sergipe (IFS), Ministério da Educação (MEC) e Padrão Digital Gov.br.
5. **Performance:** Carregamento ultra-rápido, tipografia otimizada em `.woff2` e renderização fluida sem travamentos.
6. **Mobile First & Print First:** Interfaces responsivas para dispositivos móveis e layout impecável para exportação física em A4/PDF.
7. **Escalabilidade & Reutilização:** Componentes desacoplados consumindo estritamente tokens semânticos (`semantic.*`).

---

## 2. Convenção de Nomenclatura de Tokens (Naming Convention)

A nomenclatura segue a sintaxe hierárquica baseada no Style Dictionary e Figma Variables:

```text
[camada].[categoria].[item/funcao].[variante/estado]
```

### Exemplos Normativos:
- **Foundation Token:** `foundation.colors.gray.100`
- **Semantic Surface:** `semantic.surface.default` (Aponta para `{foundation.colors.gray.0}` em Light Mode)
- **Semantic Text:** `semantic.text.primary` (Aponta para `{foundation.colors.gray.900}` em Light Mode)
- **Component Background:** `component.button.primary.background`
- **Component State:** `component.button.primary.hover`
- **Pattern Component:** `pattern.dashboard.sidebar`

---

## 3. Governança Institucional (Brand Guidelines - Imutável)

As diretrizes desta seção derivam do Manual de Identidade Visual oficial do Partiu IF e do Padrão Digital do Governo Federal. **Elas são normativas e imutáveis pelo produto.**

### 3.1 Cores Oficiais da Marca
- **Primary (`#359830`):** Verde IFS oficial.
- **Secondary (`#F27405`):** Laranja Partiu IF.
- **Danger / Destructive (`#C90C0F`):** Vermelho IFS oficial.

### 3.2 Tipografia Oficial
- Família oficial: **Rawline**, fonte oficial do Padrão Digital do Governo Federal (Gov.br).

### 3.3 Regras de Aplicação da Marca & Área de Proteção
- **Margem de Proteção (Clear Space):** Mínimo equivalente à altura da letra "P" da marca (mínimo de `16px`).
- **Redução Mínima:** `120px` (Web) / `25mm` (Impresso/PDF).
- **Uso em Dark Mode / Fundos Escuros (`bg-slate-900`, `bg-[#0B1220]`):** É **obrigatorio** conter a logomarca dentro de um **box/container branco (`bg-white`)** com cantos suaves e área de proteção mantida, garantindo 100% de legibilidade e conformidade com o manual institucional.
- **Assinatura Institucional de Rodapé:** Sequência estrita: Base de Apoio → Partiu IF → IFS → FUNCERN → MEC/Governo Federal (extrema direita).

---

## 4. Foundation Tokens (Tokens Primitivos)

### 4.1 Escala Neutral de Cinzas (`foundation.colors.gray`)
| Token | Hex | Aplicação Primitiva |
|---|---|---|
| `gray.0` | `#FFFFFF` | Branco puro |
| `gray.50` | `#F8FAFC` | Fundo suavizado da aplicação em Light Mode |
| `gray.100` | `#F1F5F9` | Containers neutros sutis / Hover leve |
| `gray.200` | `#E2E8F0` | Linhas estruturais e bordas padrão |
| `gray.300` | `#CBD5E1` | Bordas de elementos interativos passivos |
| `gray.400` | `#94A3B8` | Ícones desativados e texto desabilitado |
| `gray.500` | `#64748B` | Texto muted e rótulos auxiliares |
| `gray.600` | `#475569` | Texto secundário de leitura |
| `gray.700` | `#334155` | Bordas e elementos em Dark Mode |
| `gray.800` | `#1E293B` | Superfície de cartões em Dark Mode |
| `gray.900` | `#0F172A` | Texto primário em Light Mode / Fundo container |

### 4.2 Data Visualization (`foundation.colors.charts`)
- `charts.blue`: `#2563EB` | `charts.green`: `#16A34A` | `charts.orange`: `#F27405`
- `charts.red`: `#DC2626` | `charts.purple`: `#9333EA` | `charts.cyan`: `#0891B2`

### 4.3 Espaçamento (`foundation.spacing`), Raio (`radius`), Elevação & Z-Index
- **Spacing Scale:** `0` (0px), `2` (2px), `4` (4px), `8` (8px), `12` (12px), `16` (16px), `20` (20px), `24` (24px), `32` (32px), `40` (40px), `48` (48px), `64` (64px), `80` (80px), `96` (96px).
- **Radius:** `none` (0px), `xs` (4px), `sm` (8px), `md` (12px), `lg` (16px), `xl` (24px), `full` (9999px).
- **Z-Index:** `base` (0), `dropdown` (100), `sticky` (200), `overlay` (300), `modal` (400), `toast` (500), `tooltip` (600).
- **Motion:** `duration.fast` (150ms), `duration.normal` (250ms), `duration.slow` (400ms); `easing.standard`, `entrance`, `exit`.
- **Opacity:** `disabled` (0.38), `hover` (0.08), `focus` (0.12), `selected` (0.16).
- **Layout Grid:** 12 Colunas, Gutter `24px`, Max-Width `1280px` (`xl`) / `1440px` (`2xl`).

---

## 5. Semantic Tokens (Aliases Orientados a Temas)

> **Regra de Arquitetura:** Os componentes da biblioteca NUNCA consomem diretamente a camada `foundation` (ex: `gray-100`). Todos os componentes devem consumir estritamente os aliases semânticos abaixo.

### 5.1 Aliases Light & Dark Mode
| Semantic Token | Light Alias (Foundation) | Dark Alias (Foundation) |
|---|---|---|
| `semantic.background` | `{foundation.colors.gray.50}` | `#0B1220` |
| `semantic.surface` | `{foundation.colors.gray.0}` | `#111827` |
| `semantic.card` | `{foundation.colors.gray.0}` | `{foundation.colors.gray.800}` |
| `semantic.surface_container` | `{foundation.colors.gray.100}` | `{foundation.colors.gray.800}` |
| `semantic.text.primary` | `{foundation.colors.gray.900}` | `{foundation.colors.gray.50}` |
| `semantic.text.secondary` | `{foundation.colors.gray.600}` | `{foundation.colors.gray.300}` |
| `semantic.text.muted` | `{foundation.colors.gray.500}` | `{foundation.colors.gray.400}` |
| `semantic.border.subtle` | `{foundation.colors.gray.200}` | `{foundation.colors.gray.700}` |
| `semantic.border.default` | `{foundation.colors.gray.300}` | `{foundation.colors.gray.600}` |

### 5.2 Estados Semânticos (`semantic.states`)
- **Success:** Background `#DCFCE7`, Texto `#166534`, Borda `#86EFAC`
- **Warning:** Background `#FEF3C7`, Texto `#92400E`, Borda `#FDE047`
- **Error:** Background `#FEE2E2`, Texto `#B91C1C`, Borda `#FCA5A5`
- **Info:** Background `#DBEAFE`, Texto `#1D4ED8`, Borda `#93C5FD`

---

## 6. Component Library (Biblioteca de 32 Componentes)

Todos os 32 componentes implementam a matriz completa de 7 estados interativos (`default`, `hover`, `focus`, `focus-visible`, `pressed`, `disabled`, `loading`):

### Core Components (22)
Button, Card, Input, Textarea, Select, Checkbox, Radio, Switch, Badge, Chip, Alert, Dialog, Drawer, Accordion, Tabs, Breadcrumb, Pagination, Avatar, Table, Skeleton, Tooltip, Toast.

### Componentes Especializados do Portal (10)
1. **Empty State:** Telas de estado vazio para buscas sem resultado, ausência de atividades e cadastros.
2. **Progress:** Indicadores lineares e circulares de upload e processamento de IA/PDF.
3. **Spinner:** Estado de carregamento rápido em botões e pequenos containers.
4. **File Card:** Cards dedicados para visualização e download de arquivos `.pdf`, `.docx`, `.zip` e links.
5. **Search Bar:** Barra de busca global com suporte a atalhos de teclado e autocompletar.
6. **Command Palette:** Menu suspenso de ações rápidas (`Ctrl+K` / `Cmd+K`) para administradores.
7. **Timeline:** Histórico cronológico de versões de atividades e revisões pedagógicas.
8. **Stepper:** Assistente passo-a-passo (wizard) para criação de provas e atividades.
9. **Data List:** Listagens adaptativas para telas móbile e dispositivos sensíveis ao toque.
10. **Stat Card:** Cartões de indicadores KPI para os dashboards de gestão.

---

## 7. Patterns (Padrões de Aplicação & Impressão)

- **Navigation:** Header institucional com barra parceira, menu responsivo e breadcrumbs sem rotas fantasmas.
- **Forms & Search:** Validação visual em tempo real, máscaras de dados e foco com `ring-2 ring-emerald-500`.
- **Dashboard:** Grid fluido de 12 colunas com Stat Cards e gráficos acessíveis.
- **PDF Viewer & Fallback Mobile:** Em telas pequenas (`< 1024px`), substituição de iFrames por card fallback de abertura direta (`target="_blank"`).
- **Print & PDF Tokens:**
  - Layout físico A4 com margens normatizadas (`20mm`).
  - Escala de fonte para impressão e suporte a alto contraste em escala de cinza (`grayscale`).
  - Ocultação automática de botões interativos e navegação durante a impressão via CSS `@media print`.

---

## 8. Checklist Normativo de Acessibilidade (WCAG 2.2 AA)

- [x] **Keyboard Navigation:** Todos os elementos acionáveis são acessíveis via `Tab`, `Enter` e `Space`.
- [x] **Focus Ring:** Indicador de foco visível e de alto contraste em todos os componentes interativos.
- [x] **Screen Readers:** Uso obrigatório de `aria-label`, `aria-expanded`, `aria-live` e marcação semântica HTML5.
- [x] **Contraste Mínimo:** Razão de contraste mínima de 4.5:1 para texto normal e 3:1 para texto grande.
- [x] **Touch Targets:** Área de toque mínima de `44x44px` em dispositivos móveis.
- [x] **Reduced Motion & Preferences:** Respeito à preferência do sistema `@media (prefers-reduced-motion: reduce)`.
- [x] **Independência de Cor:** Informações de estado nunca dependem exclusivamente de cor (incluem ícone e texto explicativo).

---

## 9. Implementation Guide (Tailwind v4, React & Next.js)

### Mapeamento em CSS Variables (`app/globals.css`)
```css
:root {
  --color-surface: var(--color-gray-0);
  --color-background: var(--color-gray-50);
  --color-text-primary: var(--color-gray-900);
}

.dark {
  --color-surface: #111827;
  --color-background: #0B1220;
  --color-text-primary: var(--color-gray-50);
}
```

---

## 10. Governance (Governança & Evolução do Design System)

1. **Versionamento Semântico (SemVer):** Atualizações de tokens e componentes seguem a convenção `MAJOR.MINOR.PATCH`.
2. **Processo de Criação de Tokens:** Novos tokens devem obrigatoriamente passar por auditoria de contraste e aprovação da equipe de design.
3. **Deprecação:** Tokens ou componentes obsoletos são marcados como `@deprecated` com janela mínima de 2 versões antes de sua remoção.
4. **Verificação de Integridade:** Validação automatizada de referências `{...}`, teste de contraste WCAG 2.2 AA e garantia de paridade entre `public/documentos/identidade-visual/DESIGN.md` e `docs/institucional/identidade-visual/DESIGN.md`.

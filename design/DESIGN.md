---
name: Sistemas de Alta Precisão
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#464554'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#777586'
  outline-variant: '#c7c4d7'
  surface-tint: '#5148d7'
  primary: '#2a14b4'
  on-primary: '#ffffff'
  primary-container: '#4338ca'
  on-primary-container: '#c1beff'
  inverse-primary: '#c3c0ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#692400'
  on-tertiary: '#ffffff'
  tertiary-container: '#8f3400'
  on-tertiary-container: '#ffb393'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e3dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#100069'
  on-primary-fixed-variant: '#372abf'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdbcd'
  tertiary-fixed-dim: '#ffb597'
  on-tertiary-fixed: '#360f00'
  on-tertiary-fixed-variant: '#7d2d00'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 24px
  gutter: 16px
  stack-sm: 4px
  stack-md: 12px
  stack-lg: 24px
---

## Brand & Style
Esta linguagem visual é fundamentada na clareza técnica e na eficiência operacional. O sistema de design adota uma estética **Minimalista Corporativa**, inspirada no rigor do shadcn/ui, priorizando a legibilidade e a redução de ruído cognitivo.

O objetivo é evocar uma resposta emocional de confiança, profissionalismo e controle. A interface deve parecer uma ferramenta de precisão: utilitária, discreta e extremamente organizada. O uso de espaços em branco não é apenas estético, mas uma ferramenta funcional para separar fluxos de trabalho complexos.

## Colors
A paleta é centrada no **Indigo Profundo**, utilizado para ações primárias e estados ativos, simbolizando autoridade e estabilidade.

- **Primária (Indigo):** Utilizada para botões de ação principal, estados de foco e links de navegação crítica.
- **Neutros (Slate/Zinc):** Uma escala de cinzas frios que define a hierarquia textual e as fronteiras estruturais (bordas).
- **Semântica:** O vermelho e o verde são aplicados com moderação para feedbacks de erro e sucesso, garantindo que a atenção do usuário seja capturada apenas quando necessário.
- **Fundo:** Superfícies predominantemente brancas (#FFFFFF) com sutis variações de cinza claro (#F8FAFC) para distinguir áreas de conteúdo de barras laterais ou cabeçalhos.

## Typography
Utilizamos a **Inter** por sua neutralidade sistemática e excelente legibilidade em telas de alta densidade de pixels. A hierarquia é rigorosa, utilizando variações de peso (Weight) e cor (Contrast) em vez de apenas tamanho.

Títulos utilizam pesos `600` ou `700` com tracking levemente negativo para um aspecto mais moderno e compacto. O corpo de texto padrão utiliza `14px` ou `16px`, garantindo conforto em aplicações densas em dados. Rótulos (Labels) sempre utilizam peso `500` para distinção clara entre campo e valor.

## Layout & Spacing
O sistema utiliza um **Grid de 12 colunas** para desktop, adaptando-se para 4 colunas em dispositivos móveis. A unidade base de espaçamento é de `8px`, criando um ritmo visual consistente (8, 16, 24, 32, 48, 64).

A filosofia de layout foca em agrupamentos lógicos. Elementos relacionados utilizam `stack-sm` (4px), enquanto seções distintas dentro de um card utilizam `stack-lg` (24px). As margens externas seguem o padrão de `24px` em tablets e `16px` em celulares para maximizar a área de conteúdo.

## Elevation & Depth
A profundidade neste design system é comunicada através de **Outlines de Baixo Contraste** e camadas tonais, evitando sombras pesadas que possam poluir a interface.

1. **Nível 0 (Fundo):** Superfície base em cinza ultra-claro ou branco.
2. **Nível 1 (Cards/Containers):** Fundo branco com borda de 1px em `#E2E8F0`. Sem sombra ou sombra extremamente difusa (4px blur, 2% opacidade).
3. **Nível 2 (Popovers/Modais):** Bordas nítidas acompanhadas de uma sombra de elevação média para focar a atenção do usuário, separando fisicamente o elemento do plano de fundo.

O foco (Focus State) é indicado por um anel (ring) de 2px na cor primária com um offset de 2px, garantindo acessibilidade clara.

## Shapes
As formas seguem um padrão de **Cantos Suaves (Soft)**. O raio de curvatura de `0.25rem` (4px) é aplicado à maioria dos componentes menores, como botões e inputs, enquanto containers maiores como Cards utilizam `0.5rem` (8px).

Esta escolha equilibra a rigidez profissional com uma estética contemporânea e amigável. Ícones devem seguir a mesma diretriz de cantos levemente arredondados para manter a coesão visual.

## Components

### Botões
- **Primário:** Fundo Indigo, texto branco. Sem gradientes.
- **Secundário:** Borda fina cinza, fundo transparente, efeito hover em cinza muito claro.
- **Ghost:** Sem bordas ou fundo, apenas texto. Utilizado para ações menos importantes.

### Inputs e Formulários
- **Estado Padrão:** Borda `1px` cinza claro, fundo branco.
- **Estado de Foco:** Borda Indigo com anel de foco externo.
- **Validação:** Mensagens de erro em `body-sm` vermelho, posicionadas imediatamente abaixo do campo. O campo recebe borda vermelha apenas em estado de erro.
- **Labels:** Sempre acima do campo, em `label-md`, com alto contraste.

### Cards
- Estrutura composta por: `Header` (Título + Descrição opcional), `Content` (Corpo) e `Footer` (Ações alinhadas à direita).
- Bordas sutis e padding interno generoso (`24px`).

### Badges / Chips
- Formas arredondadas (pill-shaped) com fundo em tons pastéis das cores semânticas e texto em tom escuro para contraste. Ex: Sucesso = Fundo Verde Claro + Texto Verde Escuro.

### Listas e Tabelas
- Linhas horizontais finas para separação. Cabeçalhos de tabela em cinza escuro com peso `600`. Hover state nas linhas para facilitar a leitura em desktops.
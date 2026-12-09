---
name: ACENDER
description: A conta de energia como objeto da página, no azul e amarelo do logo.
colors:
  navy: "#003366"
  navy-deep: "#002447"
  navy-raise: "#0b4378"
  sun: "#f5c124"
  sun-hover: "#ffd34d"
  ink: "#0b1f33"
  muted: "#475a6e"
  on-navy-muted: "#c6d4e4"
  ice: "#eef3f8"
  paper: "#ffffff"
  line: "#d5dfea"
  line-strong: "#8496aa"
  ok: "#17703f"
  error: "#b42318"
  whatsapp: "#157a43"
typography:
  family: "Poppins (assinatura do logo), 400/500/600/700, auto-hospedada via @fontsource"
  display: "clamp(2.125rem, 1.2rem + 2.6vw, 3.125rem) / 1.08, 700, -0.028em"
  headline: "clamp(1.75rem, 1.1rem + 2.1vw, 2.625rem) / 1.14, 700, -0.022em"
  body: "1rem / 1.6, 400"
radius:
  control: "12px"
  panel: "20px a 24px"
---

# ACENDER — sistema visual da LP

## Ideia

O número em reais é o herói, impresso num papel de conta de energia (cartão branco, régua azul no topo, linhas tracejadas, borda inferior serrilhada). A usina aparece só de longe, vista do alto, como origem dos créditos. Nada de placa em close ou montagem.

## Cor

- Azul #003366 domina: hero, Como funciona (sobre a usina), simulador, rodapé.
- Amarelo #F5C124 só em ação (botões), nos três raios do logo, no valor da economia e no marca-texto de destaque. Nunca como texto sobre branco.
- Claro: branco e azul-gelo #EEF3F8 alternados para leitura. A chamada final é amarela inteira, com botão azul.
- Foco: contorno azul em fundo claro, amarelo em fundo azul.

## Componentes

- **Papel da conta** (`components/conta-papel.tsx`): imprime uma vez ao aparecer (clip-path de cima para baixo, 1s). Bloco azul interno com a economia em amarelo.
- **Botões**: amarelo com texto azul (principal), azul (sobre amarelo), contorno azul, texto. Altura mínima 52px (60px nos grandes), pressionar reduz para 97%.
- **Checks**: círculo amarelo com check azul (sobre azul ou branco); "não é para você" em círculo cinza.
- **Simulador**: uma pergunta por tela, barra de progresso em segmentos amarelos, opções como cartões com borda que fica azul quando marcadas, slider com trilho azul e polegar amarelo, busca de cidade com lista.
- **Linha do tempo**: marcos amarelos numerados ligados por tracejado amarelo, horizontal no desktop e vertical no celular.
- **FAQ**: `details` nativo, sinal de mais que gira 45° e fica amarelo ao abrir.
- **WhatsApp flutuante** (celular): pílula verde escura, aparece depois do hero e some sobre o simulador.

## Movimento

Um momento autoral: a impressão do papel da conta (hero e resultado do simulador). Troca de pergunta desliza 14px com fade. Tudo vira instantâneo com `prefers-reduced-motion`.

## Imagem

Fotos de donos de negócio reais (banco, provisórias) e usinas vistas do alto. Cantos de 20px. Ver `IMAGENS.md`.

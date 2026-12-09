---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/obrigado/page.tsx", "components/simulador.tsx"]
---

## Scope

LP de sprint (Fast Traffic) da ACENDER, energia solar por assinatura (`app/page.tsx`) e página de obrigado (`app/obrigado/page.tsx`). Modo: Persuade. Visitante: dono de comércio ou pequena indústria na Bahia, vindo de anúncio no celular. Ação: simular a economia (4 perguntas) e deixar o WhatsApp; depois, mandar a foto da conta pelo WhatsApp.

## Constraints

Copy, ordem das dobras, perguntas, mensagens de desqualificação e textos de WhatsApp vêm do doc da agência (01/12/2026). Logo e cores do logo (#003366, #F5C124) são compromisso de marca. Regras de copy em PRODUCT.md. Depoimentos fora até haver reais. Fotos provisórias: banco Freepik (usinas, donos de negócio), sem foto da ACENDER.

## Direction contract

THESIS: A conta de energia é o objeto da página. O número em reais (a economia estimada) é o herói, impresso num papel de conta que o visitante reconhece; a usina aparece só como origem distante dos créditos, vista do alto. Recusa o padrão do setor: placa solar em close, céu azul, headline sobre gradiente verde e fileira de ícones de folha.

OWN-WORLD: Campo azul #003366 dono do hero, do Como funciona (sobre a usina vista do alto), do simulador e do rodapé (cerca de 45% da página); chamada final em campo amarelo inteiro com botão azul. Amarelo #F5C124 só em ação, nos três raios do logo e no valor da economia. Branco e um azul-gelo #EEF3F8 para leitura. Papel de conta: cartão branco de cantos levemente arredondados, régua tracejada de serrilha, linhas de valor alinhadas à direita em algarismos tabulares. Poppins (assinatura do logo) em 700/600 nos títulos, 400/500 no corpo. Botões amarelos com texto azul, cantos de 12px.

STORY: O dono entende em uma tela que paga até 20% menos sem instalar nada, acredita porque vê fatos curtos (40 usinas, desde 2021, R$ 0) e as regras sem letra miúda, simula com a própria conta e sai com o número da economia e um botão para mandar a fatura pelo WhatsApp.

FIRST VIEWPORT: 1440x900. Faixa azul. Header com logo negativo à esquerda e link "Falar no WhatsApp". Esquerda (6/12): tag curta em amarelo, H1 branco ~50px em cinco linhas, subheadline, 3 bullets com check amarelo, CTA amarelo "Simular minha economia", microcopy e link do WhatsApp. Direita: foto do dono com o papel na mão, e sobreposto à foto um papel de conta com "Exemplo: conta de R$ 1.000/mês → economia estimada de até R$ 180/mês", que se imprime de cima para baixo uma vez na entrada. No celular (390x844): H1, sub e CTA acima da dobra; foto e papel logo abaixo.

FORM: seed: none (pinned) — "Logo e cores conforme o manual de marca" e notas de design da copy da agência (imagem de dono de comércio com a conta na mão; tomada aérea da usina; linha do tempo horizontal/vertical; simulador uma pergunta por tela). Interação-assinatura: o simulador termina imprimindo a conta do visitante, com a linha dos créditos de energia solar e o valor da economia, no mesmo movimento de impressão do hero; movimento orquestrado uma vez na entrada do hero.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

- Fórmula do simulador ((conta − R$ 100) × 20%) a validar com a ACENDER.
- Multa de saída sem aviso, redação jurídica do FAQ 10 e do aviso legal. (Prazo confirmado: até 90 dias após a troca de titularidade.)
- Envio automático da simulação por WhatsApp e e-mail (a LP promete; depende de automação no ClickUp ou da equipe).
- Número de WhatsApp, webhook do ClickUp, Política de Privacidade, Termos, razão social, CNPJ e endereço.
- Fotos e vídeo de drone reais da ACENDER; depoimentos reais (Dobra 8).

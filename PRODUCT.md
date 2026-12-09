# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript, hospedado na Vercel. Rota de servidor (`/api/lead`) repassa o lead a um webhook (ClickUp, via `LEAD_WEBHOOK_URL`). Mesmo stack das outras LPs da agência.

## Users

Dono de comércio ou de pequena indústria na Bahia (açougue, mercado, padaria, restaurante, oficina, pequena fábrica), com conta de energia a partir de R$ 300/mês, baixa tensão (Grupo B). Chega por anúncio no Google ou na Meta, quase sempre pelo celular, com pouco tempo e desconfiado de "pegadinha". Imóvel próprio ou alugado.

## Product Purpose

LP de sprint (Fast Traffic) da ACENDER: energia solar por assinatura. O visitante responde 4 perguntas, deixa nome, empresa, WhatsApp e e-mail e só então vê a economia estimada (troca de valor pedida pelo cliente em 07/12/2026); o resultado também deve ser enviado por WhatsApp e e-mail pela ACENDER. Sucesso = lead qualificado (conta ≥ R$ 300, Grupo B, Bahia) que manda a foto da fatura pelo WhatsApp em até 5 minutos.

## Positioning

A ACENDER constrói e opera usinas solares próprias na Bahia (40 usinas, desde 2021). A energia gerada vira crédito na conta da Coelba do cliente. Sem obra, sem placa, sem investimento, sem adesão, sem fidelidade; paga só depois de receber os créditos. Fala com quem gera a energia, não com intermediário.

## Operating Context

- Tráfego pago (Google e Meta), majoritariamente mobile. O CTA principal precisa aparecer sem rolar no celular.
- Botão flutuante de WhatsApp em todas as dobras no mobile.
- Simulador: valor da conta, segmento, cidade (lista da Bahia), tipo de conta. Fórmula de exibição: economia = (conta − R$ 100) × 20%, a validar com a ACENDER.
- Desqualificação: conta abaixo de R$ 300, alta tensão (Grupo A); residência vai para resultado simples e é marcada como residencial.
- Eventos: simulacao_iniciada, simulacao_concluida, lead_qualificado, lead_desqualificado, clique_whatsapp.
- Página de obrigado com botão que abre o WhatsApp com mensagem pronta.

## Capabilities and Constraints

- Nunca escrever "venda de energia", "vendemos energia" ou "comercialização de energia". Usar "assinatura", "créditos de energia", "energia solar por assinatura".
- Nunca prometer desconto fixo garantido. Usar "até 20%", "economia estimada", "economia sobre os créditos recebidos".
- Sempre kWh para consumo e créditos, nunca só kW.
- Abrangência: Bahia inteira, não só Salvador.
- Não citar concorrentes.
- Não mostrar obra ou montagem de painel como se o cliente fosse instalar algo.
- Usar "painel", nunca "placa".
- A energia continua sendo entregue pela Coelba; a ACENDER só compensa créditos na conta. Nunca dizer que "a energia vem das usinas".
- Modelo de cobrança (cliente, 07/12/2026): a ACENDER faz a troca de titularidade da conta junto à Coelba e paga a Coelba; o cliente recebe uma fatura única da ACENDER com as informações da conta da Coelba, o desconto do mês e código de barras ou QR Code. Funciona mesmo com a conta no nome de terceiros.
- Prazo: economia em até 90 dias após a troca de titularidade.
- Programa "Indique e ganhe" (cliente, 09/12/2026): quem indica recebe 20% do valor da primeira fatura ACENDER paga pelo cliente indicado, sem limite de indicações. O indicado precisa ser Grupo B com conta a partir de R$ 300/mês. Indicação pelo WhatsApp.
- Termo: "conta de energia", nunca "conta de luz".
- Residências são atendidas, mas não entram na comunicação da página.
- Dobra de depoimentos só vai ao ar com depoimentos reais autorizados; até lá, fica fora.

## Brand Commitments

- Nome: ACENDER. Assinatura do logo: "Energia que compensa".
- Logo oficial em `public/brand/` (positivo e negativo), extraído do PDF da marca.
- Cores do logo: azul #003366 e amarelo #F5C124. Tipografia da assinatura: Poppins.
- Tom: direto, de dono para dono. Frases curtas, números concretos, zero jargão técnico. A promessa é economia sem dor de cabeça, não tecnologia.

## Evidence on Hand

- Copy completa da agência (Copy da Landing Page — ACENDER, Fast Traffic, 01/12/2026).
- Números confirmados na copy: 40 usinas na Bahia, desde 2021, até 20% de economia estimada, R$ 0 de investimento/obra/adesão.
- Sem fotos nem vídeo da ACENDER ainda: usina por banco de imagem licenciado e dono de comércio gerado por IA, ambos provisórios.
- Sem depoimentos. Multa de saída e redação jurídica do FAQ pendentes. Prazo confirmado: até 90 dias após a troca de titularidade.

## Product Principles

- Economia antes de tecnologia: o número em reais é o herói, não a placa.
- Tirar o medo da pegadinha com fatos curtos e verificáveis.
- O simulador é o produto da página: rápido, uma pergunta por tela no celular.
- Pedir só o necessário: perguntas do negócio primeiro, contato por último.

## Accessibility & Inclusion

Contraste AA, alvos de toque de 44px, simulador operável por teclado, erros anunciados em texto, respeito a `prefers-reduced-motion`. Uso majoritário no celular, muitas vezes com sol forte e conexão fraca: páginas leves e alto contraste.

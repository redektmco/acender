# LP ACENDER (Fast Traffic)

Landing page de energia solar por assinatura da ACENDER, com simulador de economia em 4 perguntas e página de obrigado que leva o lead ao WhatsApp. Next.js 16 + TypeScript, pensada para a Vercel.

## Publicar na Vercel

1. Importe este repositório na Vercel (Next.js é detectado sozinho, nada a mudar no build).
2. Em **Settings → Environment Variables**, cadastre:

| Variável | Obrigatória | Para que serve |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | sim | WhatsApp comercial, só números com 55 + DDD (ex.: `5571999999999`). Sem ele, os botões usam o número padrão do código (`557184501663`). |
| `LEAD_WEBHOOK_URL` | sim, para receber leads | Webhook que recebe os leads (hoje, um fluxo no n8n; cadastrado em Production desde 23/12/2026). Sem ele, o lead só aparece no log da Vercel. Mudou o valor? Publique de novo para valer. |
| `LEAD_WEBHOOK_TOKEN` | não | Enviado como `Authorization: Bearer …`, se o webhook exigir. |
| `NEXT_PUBLIC_PRIVACY_URL` | sim, antes de publicar | Link da Política de Privacidade (formulário e rodapé). |
| `NEXT_PUBLIC_TERMS_URL` | não | Link dos Termos de Uso (rodapé). |
| `NEXT_PUBLIC_RAZAO_SOCIAL`, `NEXT_PUBLIC_CNPJ`, `NEXT_PUBLIC_ENDERECO` | sim, antes de publicar | Linha da empresa no rodapé. Vazio = não aparece. |
| `NEXT_PUBLIC_SITE_URL` | não | Domínio final (para a imagem de compartilhamento). |

## O que chega no webhook

`POST` em JSON com `status` (qualificado, conta-baixa, grupo-a, residencial), `residencial` (true/false), `simulacao` (conta mensal, segmento, cidade, tipo de conta, economia estimada por mês e por ano), `contato` (nome, empresa, WhatsApp, e-mail), `campanha` (UTMs, gclid, fbclid, URL de entrada) e `anexo` (foto ou PDF da conta em base64, até 4 MB, quando enviado).

## Eventos de rastreamento

Vão para o `dataLayer` (GTM) e, se instalados, para `gtag` e pixel da Meta:
`simulacao_iniciada`, `simulacao_concluida`, `lead_qualificado` (também dispara `generate_lead` e `fbq('track','Lead')`), `lead_desqualificado`, `clique_whatsapp`.
Os eventos de lead só disparam depois que o envio deu certo. Instale o GTM ou os pixels em `app/layout.tsx`.

## Editar conteúdo

- Textos das dobras e FAQ: `lib/conteudo.ts`
- Fórmula e limites do simulador: `lib/config.ts` (`SIM`)
- Perguntas e regras de qualificação: `lib/simulador.ts`
- Cidades da Bahia (417, IBGE): `lib/cidades-ba.ts`
- Cores e estilos: `app/globals.css` (variáveis no topo)
- Fotos: `public/img/` (origem em `IMAGENS.md`) · Logo: `public/brand/`

## Rodar localmente

```sh
npm ci
npm run dev
```

## Pendências antes de publicar

- [ ] Validar com o jurídico a frase do modelo de locação (FAQ "Isso é legal?") e o aviso legal do rodapé.
- [ ] Confirmar o prazo médio entre assinatura e primeiro crédito (FAQ "Quanto tempo leva" está sem prazo).
- [ ] Confirmar se há multa em saída sem o aviso de 60 dias (FAQ "Tem fidelidade ou multa?").
- [ ] Coletar 2 ou 3 depoimentos reais com valor economizado (Dobra 8 está fora da página até lá).
- [ ] Revisar a copy contra o Instagram @cbenergia.acender.
- [ ] Validar a fórmula do simulador: (conta − R$ 100) × 20%.
- [ ] Trocar as fotos de banco por fotos e vídeo de drone da ACENDER.
- [ ] WhatsApp, webhook do ClickUp, Política de Privacidade, razão social, CNPJ e endereço.

## Envio da simulação por WhatsApp e e-mail

Desde 07/12/2026 o lead só vê a economia depois de deixar nome, empresa, WhatsApp e e-mail, e a página diz que a simulação também foi enviada para o WhatsApp e o e-mail dele. A LP não faz esse envio: configure no ClickUp (ou na ferramenta que recebe o webhook) uma automação que mande `simulacao.economia_estimada_mes` e `simulacao.economia_estimada_ano` para `contato.whatsapp_e164` e `contato.email`.

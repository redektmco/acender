"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ContaPapel } from "@/components/conta-papel";
import { IconArrow, IconWhatsApp, Raios } from "@/components/icons";
import { Rastreio } from "@/components/whatsapp";
import { brl, whatsappLink } from "@/lib/config";

/** Horário comercial na Bahia: segunda a sexta, das 8h às 18h. */
function emHorarioComercial(d = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Bahia",
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(d);
  const dia = parts.find((p) => p.type === "weekday")?.value ?? "";
  const hora = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  return !["Sat", "Sun"].includes(dia) && hora >= 8 && hora < 18;
}

export function Obrigado() {
  const q = useSearchParams();
  const nome = (q.get("nome") || "").slice(0, 40);
  const empresa = (q.get("empresa") || "").slice(0, 80);
  const cidade = (q.get("cidade") || "").slice(0, 60);
  const status = q.get("s") || "qualificado";
  const economia = Number(q.get("economia")) || 0;
  const valorConta = Number(q.get("valor")) || 0;
  const qualificado = status === "qualificado";
  const mostraConta = qualificado && economia > 0 && valorConta > 0;
  const [aberto, setAberto] = useState<boolean | null>(null);

  useEffect(() => setAberto(emHorarioComercial()), []);

  const mensagem = qualificado
    ? `Olá! Fiz a simulação no site e quero receber minha proposta. Sou ${nome || "[Nome]"}, da ${empresa || "[Empresa]"}, em ${cidade || "[Cidade]"}. Vou mandar a foto da conta de energia.`
    : `Olá! Deixei meu contato no site da ACENDER. Sou ${nome || "[Nome]"}, de ${cidade || "[Cidade]"}.`;

  return (
    <>
      <Rastreio />
      <main className="obrigado">
        <div className="obrigado__topo wrap">
          <a href="/">
            <img
              className="hero__logo"
              src="/brand/acender-negativo.svg"
              alt="ACENDER, voltar para a página inicial"
              width={736}
              height={232}
            />
          </a>
        </div>
        <section
          className={`obrigado__corpo wrap${mostraConta ? " obrigado__corpo--conta" : ""}`}
          aria-labelledby="obrigado-titulo"
        >
          <div className="obrigado__texto-bloco">
            <Raios className="obrigado__raios" />
            {mostraConta ? (
              <>
                <h1 id="obrigado-titulo">
                  {nome ? `${nome}, sua` : "Sua"} empresa pode economizar até{" "}
                  <span className="marca-sol">{brl(economia)}/mês</span>
                </h1>
                <p className="obrigado__economia">
                  Isso dá até <strong>{brl(economia * 12)} por ano</strong> de
                  volta para o caixa da sua empresa. Também enviamos esta simulação para o seu WhatsApp e e-mail.
                </p>
              </>
            ) : (
              <>
                <h1 id="obrigado-titulo">
                  Pronto{nome ? `, ${nome}` : ""}! Sua simulação foi recebida.
                </h1>
                {qualificado && economia > 0 ? (
                  <p className="obrigado__economia">
                    Economia estimada de até{" "}
                    <strong>{brl(economia)}/mês</strong>
                    {empresa ? ` para a ${empresa}` : ""}.
                  </p>
                ) : null}
              </>
            )}

            {qualificado ? (
              aberto === false ? (
                <p className="obrigado__texto">
                  Recebemos sua simulação! Nosso time responde no próximo dia
                  útil logo cedo. Se já quiser adiantar, mande a foto da conta
                  pelo WhatsApp.
                </p>
              ) : (
                <p className="obrigado__texto">
                  Um especialista da ACENDER vai falar com você pelo WhatsApp em
                  poucos minutos (de segunda a sexta, das 8h às 18h). Para
                  receber sua proposta ainda hoje, mande agora a foto da sua
                  última conta de energia.
                </p>
              )
            ) : (
              <p className="obrigado__texto">
                Recebemos seu contato. Um especialista da ACENDER fala com você
                pelo WhatsApp em horário comercial (de segunda a sexta, das 8h
                às 18h).
              </p>
            )}

            <a
              className="btn btn--sol btn--grande"
              href={whatsappLink(mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              data-local="obrigado"
            >
              <IconWhatsApp />{" "}
              {qualificado
                ? "Enviar minha conta pelo WhatsApp"
                : "Falar no WhatsApp"}
            </a>

            {qualificado ? (
              <p className="obrigado__dica">
                Pode ser foto da conta em papel (frente e verso, se tiver), foto
                da tela do app da Coelba ou o PDF do e-mail.
              </p>
            ) : null}

            <a className="obrigado__voltar" href="/">
              Voltar para a página <IconArrow />
            </a>
          </div>

          {mostraConta ? (
            <ContaPapel
              className="conta--obrigado"
              titulo="Sua simulação"
              marca={[empresa, cidade && `${cidade} · BA`]
                .filter(Boolean)
                .join(" · ")}
              linhas={[
                {
                  rotulo: "Conta de energia hoje",
                  valor: `${brl(valorConta)}/mês`,
                },
                {
                  rotulo: "Créditos de energia solar",
                  valor: "na conta da Coelba",
                  destaque: true,
                },
              ]}
              economia={brl(economia)}
              economiaAno={brl(economia * 12)}
              rodape="Valor estimado com base na conta informada. A economia real depende do seu consumo em kWh e dos créditos injetados pela usina em cada mês."
            />
          ) : null}
        </section>
      </main>
    </>
  );
}

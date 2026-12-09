"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CIDADES_BA } from "@/lib/cidades-ba";
import { PRIVACY_URL, SIM, brl, economiaEstimada } from "@/lib/config";
import {
  ACCEPTED_FILES,
  MAX_FILE_BYTES,
  SEGMENTOS,
  TIPOS_CONTA,
  classificar,
  type Segmento,
  type Status,
  type TipoConta,
} from "@/lib/simulador";
import { captureAttribution, track } from "@/lib/tracking";
import { ContaPapel } from "./conta-papel";
import { IconArrow, IconBack, IconCheck, IconSearch, IconUpload } from "./icons";

type Pergunta = "conta" | "segmento" | "cidade" | "tipo";

const norm = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
const CIDADES_NORM = CIDADES_BA.map((c) => ({ nome: c, n: norm(c) }));

function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MENSAGEM: Record<Exclude<Status, "qualificado">, { titulo: string; texto: string; botao: string }> = {
  "conta-baixa": {
    titulo: "Por enquanto, ainda não é para a sua conta",
    texto:
      "Por enquanto, nossa assinatura atende contas a partir de R$ 300/mês. Deixe seu WhatsApp e avisamos quando tivermos uma opção para o seu perfil.",
    botao: "Quero ser avisado",
  },
  "grupo-a": {
    titulo: "Conta de alta tensão tem outra regra",
    texto:
      "Contas de alta tensão têm uma regra diferente e não recebem estes créditos. Se quiser, nossa equipe avalia outras soluções para sua empresa. Deixe seu contato.",
    botao: "Quero que avaliem minha empresa",
  },
  residencial: {
    titulo: "Também atendemos residências!",
    texto: "Deixe seu WhatsApp e um especialista fala com você.",
    botao: "Quero falar com um especialista",
  },
};

export function Simulador() {
  const router = useRouter();
  const uid = useId();
  const [conta, setConta] = useState<number>(SIM.sugerido);
  const [contaTexto, setContaTexto] = useState<string>(String(SIM.sugerido));
  const [segmento, setSegmento] = useState<Segmento | "">("");
  const [cidade, setCidade] = useState("");
  const [busca, setBusca] = useState("");
  const [tipo, setTipo] = useState<TipoConta | "">("");
  const [passo, setPasso] = useState(0);
  const [resultado, setResultado] = useState(false);
  const [erro, setErro] = useState("");
  const iniciou = useRef(false);
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const moveuFoco = useRef(false);

  const perguntas: Pergunta[] = segmento === "residencia" ? ["conta", "segmento", "cidade"] : ["conta", "segmento", "cidade", "tipo"];
  const atual = perguntas[Math.min(passo, perguntas.length - 1)];
  const status = classificar(conta, (segmento || "outro") as Segmento, tipo);
  const economia = economiaEstimada(conta);

  useEffect(() => {
    if (moveuFoco.current) tituloRef.current?.focus({ preventScroll: false });
  }, [passo, resultado]);

  function comecou() {
    if (iniciou.current) return;
    iniciou.current = true;
    track("simulacao_iniciada");
  }

  function setValor(v: number) {
    comecou();
    const n = Math.max(0, Math.min(100000, Math.round(v)));
    setConta(n);
    setContaTexto(String(n));
  }

  function validar(): string {
    if (atual === "conta" && (!conta || conta < SIM.sliderMin)) return `Informe um valor a partir de ${brl(SIM.sliderMin)}.`;
    if (atual === "segmento" && !segmento) return "Escolha o tipo do seu negócio.";
    if (atual === "cidade" && !cidade) return "Escolha a cidade na lista. Digite as primeiras letras para buscar.";
    if (atual === "tipo" && !tipo) return "Escolha uma das opções. Se não souber, marque “Não sei”.";
    return "";
  }

  function avancar() {
    comecou();
    const e = validar();
    setErro(e);
    if (e) return;
    moveuFoco.current = true;
    if (passo >= perguntas.length - 1) {
      setResultado(true);
      track("simulacao_concluida", { status, conta, economia_estimada: status === "qualificado" ? economia : 0 });
      return;
    }
    setPasso((p) => p + 1);
  }

  function voltar() {
    setErro("");
    moveuFoco.current = true;
    if (resultado) {
      setResultado(false);
      return;
    }
    setPasso((p) => Math.max(0, p - 1));
  }

  function refazer() {
    moveuFoco.current = true;
    setResultado(false);
    setPasso(0);
    setErro("");
  }

  return (
    <div className="sim">
      {!resultado ? (
        <form
          className="sim__pergunta"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            avancar();
          }}
        >
          <div className="sim__progresso" aria-hidden="true">
            {perguntas.map((p, i) => (
              <span key={p} className={i <= passo ? "is-feito" : undefined} />
            ))}
          </div>
          <p className="sim__contador">
            Pergunta {passo + 1} de {perguntas.length}
          </p>

          {atual === "conta" && (
            <fieldset className="sim__campo" key="conta">
              <legend>
                <h3 ref={tituloRef} tabIndex={-1}>
                  Quanto sua empresa paga na conta de energia por mês, em média?
                </h3>
              </legend>
              <label className="sim__valor" htmlFor={`${uid}-valor`}>
                <span className="sim__rs">R$</span>
                <input
                  id={`${uid}-valor`}
                  inputMode="numeric"
                  autoComplete="off"
                  value={contaTexto}
                  aria-describedby={`${uid}-valor-ajuda`}
                  onChange={(e) => {
                    const d = e.target.value.replace(/\D/g, "").slice(0, 6);
                    setContaTexto(d);
                    comecou();
                    setConta(Number(d) || 0);
                  }}
                  onBlur={() => setContaTexto(String(conta || ""))}
                />
                <span className="sim__mes">por mês</span>
              </label>
              <input
                type="range"
                className="sim__slider"
                min={SIM.sliderMin}
                max={SIM.sliderMax}
                step={SIM.sliderStep}
                value={Math.min(Math.max(conta, SIM.sliderMin), SIM.sliderMax)}
                aria-label="Valor médio da conta de energia por mês"
                aria-valuetext={brl(conta)}
                style={{ ["--pct" as string]: `${((Math.min(Math.max(conta, SIM.sliderMin), SIM.sliderMax) - SIM.sliderMin) / (SIM.sliderMax - SIM.sliderMin)) * 100}%` }}
                onChange={(e) => setValor(Number(e.target.value))}
              />
              <div className="sim__escala" aria-hidden="true">
                <span>{brl(SIM.sliderMin)}</span>
                <span>{brl(SIM.sliderMax)}+</span>
              </div>
              <p className="sim__ajuda" id={`${uid}-valor-ajuda`}>
                Arraste ou digite o valor. Pode ser a média das últimas contas.
              </p>
            </fieldset>
          )}

          {atual === "segmento" && (
            <fieldset className="sim__campo" key="segmento">
              <legend>
                <h3 ref={tituloRef} tabIndex={-1}>
                  Qual é o seu tipo de negócio?
                </h3>
              </legend>
              <div className="sim__opcoes">
                {SEGMENTOS.map((o) => (
                  <label key={o.value} className="opcao">
                    <input
                      type="radio"
                      name="segmento"
                      value={o.value}
                      checked={segmento === o.value}
                      onChange={() => {
                        comecou();
                        setSegmento(o.value);
                        setErro("");
                      }}
                    />
                    <span>{o.label}</span>
                    <IconCheck className="opcao__check" />
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {atual === "cidade" && (
            <CampoCidade
              key="cidade"
              tituloRef={tituloRef}
              cidade={cidade}
              busca={busca}
              setBusca={setBusca}
              onEscolher={(c) => {
                setCidade(c);
                setErro("");
              }}
              onLimpar={() => setCidade("")}
            />
          )}

          {atual === "tipo" && (
            <fieldset className="sim__campo" key="tipo">
              <legend>
                <h3 ref={tituloRef} tabIndex={-1}>
                  Sua conta é de baixa tensão (a mais comum em comércios)?
                </h3>
              </legend>
              <div className="sim__opcoes sim__opcoes--coluna">
                {TIPOS_CONTA.map((o) => (
                  <label key={o.value} className="opcao">
                    <input
                      type="radio"
                      name="tipo"
                      value={o.value}
                      checked={tipo === o.value}
                      onChange={() => {
                        setTipo(o.value);
                        setErro("");
                      }}
                    />
                    <span>{o.label}</span>
                    <IconCheck className="opcao__check" />
                  </label>
                ))}
              </div>
              <p className="sim__ajuda">Não sabe? Sem problema. Ao enviar a conta, a gente confere para você.</p>
            </fieldset>
          )}

          {erro ? (
            <p className="sim__erro" role="alert">
              {erro}
            </p>
          ) : null}

          <div className="sim__acoes">
            {passo > 0 ? (
              <button type="button" className="btn btn--texto" onClick={voltar}>
                <IconBack /> Voltar
              </button>
            ) : (
              <span />
            )}
            <button type="submit" className="btn btn--sol">
              {passo >= perguntas.length - 1 ? "Ver minha economia" : "Continuar"} <IconArrow />
            </button>
          </div>
        </form>
      ) : (
        <Resultado
          tituloRef={tituloRef}
          status={status}
          conta={conta}
          economia={economia}
          segmento={segmento as Segmento}
          cidade={cidade}
          tipo={tipo}
          onVoltar={voltar}
          onRefazer={refazer}
          onEnviado={(q) => router.push(`/obrigado?${q}`)}
        />
      )}
    </div>
  );
}

function CampoCidade({
  tituloRef,
  cidade,
  busca,
  setBusca,
  onEscolher,
  onLimpar,
}: {
  tituloRef: React.RefObject<HTMLHeadingElement | null>;
  cidade: string;
  busca: string;
  setBusca: (v: string) => void;
  onEscolher: (c: string) => void;
  onLimpar: () => void;
}) {
  const uid = useId();
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(0);
  const valor = cidade && !aberto ? cidade : busca;

  const resultados = useMemo(() => {
    const q = norm(busca);
    if (!q) return [] as string[];
    const comeca = CIDADES_NORM.filter((c) => c.n.startsWith(q));
    const contem = CIDADES_NORM.filter((c) => !c.n.startsWith(q) && c.n.includes(q));
    return [...comeca, ...contem].slice(0, 7).map((c) => c.nome);
  }, [busca]);

  function escolher(c: string) {
    onEscolher(c);
    setBusca(c);
    setAberto(false);
  }

  const listId = `${uid}-lista`;
  const mostrar = aberto && busca.length > 0;

  return (
    <fieldset className="sim__campo">
      <legend>
        <h3 ref={tituloRef} tabIndex={-1}>
          Em qual cidade fica a empresa?
        </h3>
      </legend>
      <div className="cidade">
        <label className="visually-hidden" htmlFor={`${uid}-cidade`}>
          Cidade na Bahia
        </label>
        <div className={`cidade__campo${cidade && !aberto ? " is-ok" : ""}`}>
          <IconSearch className="cidade__lupa" />
          <input
            id={`${uid}-cidade`}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={mostrar}
            aria-controls={listId}
            aria-activedescendant={mostrar && resultados[ativo] ? `${listId}-${ativo}` : undefined}
            autoComplete="off"
            placeholder="Digite o nome da cidade"
            value={valor}
            onFocus={() => {
              if (cidade) setBusca(cidade);
            }}
            onChange={(e) => {
              setBusca(e.target.value);
              setAberto(true);
              setAtivo(0);
              if (cidade) onLimpar();
            }}
            onKeyDown={(e) => {
              if (!mostrar) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setAtivo((a) => Math.min(a + 1, resultados.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setAtivo((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter" && resultados[ativo]) {
                e.preventDefault();
                escolher(resultados[ativo]);
              } else if (e.key === "Escape") {
                setAberto(false);
              }
            }}
            onBlur={() => {
              window.setTimeout(() => {
                setAberto(false);
                const exata = CIDADES_NORM.find((c) => c.n === norm(busca));
                if (exata) onEscolher(exata.nome);
              }, 120);
            }}
          />
          {cidade && !aberto ? <IconCheck className="cidade__ok" /> : null}
        </div>
        {mostrar ? (
          <ul className="cidade__lista" id={listId} role="listbox" aria-label="Cidades encontradas">
            {resultados.length ? (
              resultados.map((c, i) => (
                <li
                  key={c}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === ativo}
                  className={i === ativo ? "is-ativo" : undefined}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    escolher(c);
                  }}
                  onMouseEnter={() => setAtivo(i)}
                >
                  {c}
                  <span>BA</span>
                </li>
              ))
            ) : (
              <li className="cidade__vazio" role="option" aria-disabled="true" aria-selected="false">
                Nenhuma cidade da Bahia com esse nome. Confira a grafia.
              </li>
            )}
          </ul>
        ) : null}
      </div>
      <p className="sim__ajuda">Atendemos empresas em toda a Bahia, em cidades atendidas pela Coelba.</p>
    </fieldset>
  );
}

function Resultado({
  tituloRef,
  status,
  conta,
  economia,
  segmento,
  cidade,
  tipo,
  onVoltar,
  onRefazer,
  onEnviado,
}: {
  tituloRef: React.RefObject<HTMLHeadingElement | null>;
  status: Status;
  conta: number;
  economia: number;
  segmento: Segmento;
  cidade: string;
  tipo: TipoConta | "";
  onVoltar: () => void;
  onRefazer: () => void;
  onEnviado: (query: string) => void;
}) {
  const uid = useId();
  const qualificado = status === "qualificado";
  const [nome, setNome] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [whats, setWhats] = useState("");
  const [email, setEmail] = useState("");
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [aceite, setAceite] = useState(false);
  const [website, setWebsite] = useState("");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);
  const [falha, setFalha] = useState("");

  function validar() {
    const e: Record<string, string> = {};
    if (nome.trim().length < 2) e.nome = "Escreva seu nome.";
    if (qualificado && empresa.trim().length < 2) e.empresa = "Escreva o nome da empresa.";
    const d = whats.replace(/\D/g, "");
    if (d.length < 10 || d.length > 11) e.whats = "WhatsApp com DDD, por exemplo (71) 99999-9999.";
    if (!EMAIL_RE.test(email.trim())) e.email = "Escreva um e-mail válido, por exemplo nome@empresa.com.br.";
    if (arquivo && arquivo.size > MAX_FILE_BYTES) e.arquivo = "Arquivo acima de 4 MB. Mande uma foto menor ou envie pelo WhatsApp depois.";
    if (!aceite) e.aceite = "Marque a caixa para a gente poder falar com você.";
    return e;
  }

  async function enviar(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    setFalha("");
    if (Object.keys(e).length) {
      const primeiro = Object.keys(e)[0];
      document.getElementById(`${uid}-${primeiro}`)?.focus();
      return;
    }
    setEnviando(true);
    try {
      const fd = new FormData();
      fd.append(
        "dados",
        JSON.stringify({
          conta,
          segmento,
          cidade,
          tipoConta: tipo,
          nome: nome.trim(),
          empresa: empresa.trim(),
          whatsapp: whats,
          email: email.trim(),
          consentimento: aceite,
          website,
          origem: captureAttribution(),
        }),
      );
      if (arquivo) fd.append("conta_arquivo", arquivo);
      const res = await fetch("/api/lead", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Falha no envio");
      track(qualificado ? "lead_qualificado" : "lead_desqualificado", {
        status,
        segmento,
        cidade,
        conta,
        economia_estimada: qualificado ? economia : 0,
        lead_id: json.leadId,
      });
      const q = new URLSearchParams({ nome: nome.trim().split(" ")[0], s: status, cidade });
      if (qualificado) {
        q.set("empresa", empresa.trim());
        q.set("economia", String(economia));
        q.set("valor", String(conta));
      }
      onEnviado(q.toString());
    } catch {
      setFalha("Não conseguimos enviar agora. Confira sua conexão e tente de novo, ou chame a gente no WhatsApp.");
      setEnviando(false);
    }
  }

  const msg = qualificado ? null : MENSAGEM[status];

  return (
    <div className="sim__resultado">
      {qualificado ? (
        <>
          <h3 ref={tituloRef} tabIndex={-1} className="sim__resultado-titulo">
            Sua simulação está pronta
          </h3>
          <p className="sim__resultado-texto">
            Preencha seus dados para ver a economia estimada da sua empresa. Também enviamos o resultado para o seu WhatsApp e e-mail.
          </p>
          <ContaPapel
            className="conta--sim conta--bloqueada"
            titulo="Sua simulação"
            marca={`${cidade} · BA`}
            linhas={[
              { rotulo: "Conta de energia hoje", valor: `${brl(conta)}/mês` },
              { rotulo: "Créditos de energia solar", valor: "na conta da Coelba", destaque: true },
            ]}
            economia="R$ •••"
            economiaAno="R$ •••"
          />
        </>
      ) : (
        <div className="sim__aviso">
          <h3 ref={tituloRef} tabIndex={-1} className="sim__resultado-titulo">
            {msg!.titulo}
          </h3>
          <p className="sim__resultado-texto">{msg!.texto}</p>
        </div>
      )}

      <form className="dados" onSubmit={enviar} noValidate>
        <p className="dados__titulo">{qualificado ? "Para onde enviamos sua simulação?" : "Deixe seu contato"}</p>
        <div className="dados__grade">
          <Campo id={`${uid}-nome`} rotulo="Seu nome" erro={erros.nome}>
            <input
              id={`${uid}-nome`}
              autoComplete="name"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              aria-invalid={!!erros.nome}
              aria-describedby={erros.nome ? `${uid}-nome-erro` : undefined}
            />
          </Campo>
          {qualificado ? (
            <Campo id={`${uid}-empresa`} rotulo="Nome da empresa" erro={erros.empresa}>
              <input
                id={`${uid}-empresa`}
                autoComplete="organization"
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                aria-invalid={!!erros.empresa}
                aria-describedby={erros.empresa ? `${uid}-empresa-erro` : undefined}
              />
            </Campo>
          ) : null}
          <Campo id={`${uid}-whats`} rotulo="WhatsApp (com DDD)" erro={erros.whats}>
            <input
              id={`${uid}-whats`}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="(71) 99999-9999"
              value={whats}
              onChange={(e) => setWhats(maskPhone(e.target.value))}
              aria-invalid={!!erros.whats}
              aria-describedby={erros.whats ? `${uid}-whats-erro` : undefined}
            />
          </Campo>
          <Campo id={`${uid}-email`} rotulo="E-mail" erro={erros.email}>
            <input
              id={`${uid}-email`}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="nome@empresa.com.br"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!erros.email}
              aria-describedby={erros.email ? `${uid}-email-erro` : undefined}
            />
          </Campo>
        </div>

        {qualificado ? (
          <div className="arquivo">
            <label htmlFor={`${uid}-arquivo`} className="arquivo__alvo">
              <IconUpload />
              <span>
                <strong>{arquivo ? arquivo.name : "Foto ou PDF da última conta de energia"}</strong>
                <small>{arquivo ? "Toque para trocar o arquivo" : "Opcional. Envie agora e receba sua proposta mais rápido."}</small>
              </span>
            </label>
            <input
              id={`${uid}-arquivo`}
              className="visually-hidden"
              type="file"
              accept={ACCEPTED_FILES}
              onChange={(e) => setArquivo(e.target.files?.[0] ?? null)}
              aria-describedby={erros.arquivo ? `${uid}-arquivo-erro` : undefined}
            />
            {erros.arquivo ? (
              <p className="campo__erro" id={`${uid}-arquivo-erro`}>
                {erros.arquivo}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="aceite">
          <label>
            <input
              id={`${uid}-aceite`}
              type="checkbox"
              checked={aceite}
              onChange={(e) => setAceite(e.target.checked)}
              aria-invalid={!!erros.aceite}
              aria-describedby={erros.aceite ? `${uid}-aceite-erro` : undefined}
            />
            <span className="aceite__caixa" aria-hidden="true">
              <IconCheck />
            </span>
            <span>
              Concordo em receber a simulação e ser contatado pela ACENDER por WhatsApp, e-mail e telefone, conforme a{" "}
              {PRIVACY_URL ? (
                <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
                  Política de Privacidade
                </a>
              ) : (
                "Política de Privacidade"
              )}
              .
            </span>
          </label>
          {erros.aceite ? (
            <p className="campo__erro" id={`${uid}-aceite-erro`}>
              {erros.aceite}
            </p>
          ) : null}
        </div>

        <div className="visually-hidden" aria-hidden="true">
          <label>
            Site
            <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
        </div>

        {falha ? (
          <p className="sim__erro" role="alert">
            {falha}
          </p>
        ) : null}

        <button type="submit" className="btn btn--sol btn--largo" disabled={enviando} aria-busy={enviando}>
          {enviando ? "Enviando…" : qualificado ? "Ver minha economia" : msg!.botao}
          {enviando ? null : <IconArrow />}
        </button>
        {qualificado ? (
          <p className="dados__micro">
            Sem compromisso. Um especialista da ACENDER fala com você pelo WhatsApp em horário comercial.
          </p>
        ) : null}
      </form>

      <div className="sim__rodape">
        <button type="button" className="btn btn--texto" onClick={onVoltar}>
          <IconBack /> Voltar
        </button>
        <button type="button" className="btn btn--texto" onClick={onRefazer}>
          Refazer simulação
        </button>
      </div>
    </div>
  );
}

function Campo({ id, rotulo, erro, children }: { id: string; rotulo: string; erro?: string; children: React.ReactNode }) {
  return (
    <div className={`campo${erro ? " is-erro" : ""}`}>
      <label htmlFor={id}>{rotulo}</label>
      {children}
      {erro ? (
        <p className="campo__erro" id={`${id}-erro`}>
          {erro}
        </p>
      ) : null}
    </div>
  );
}

import { ContaPapel } from "@/components/conta-papel";
import {
  IconArrow,
  IconCheck,
  IconContaSubindo,
  IconConversa,
  IconConexao,
  IconFreezer,
  IconInstagram,
  IconLinkedIn,
  IconPlacaCusto,
  IconPlus,
  IconUsina,
  IconWhatsApp,
  IconX,
  Raios,
} from "@/components/icons";
import { Simulador } from "@/components/simulador";
import { Rastreio, WhatsAppFlutuante } from "@/components/whatsapp";
import {
  AINDA_NAO,
  AVISO_INDICACAO,
  AVISO_LEGAL,
  CREDIBILIDADE,
  FAQ,
  INDICACAO,
  PARA_VOCE,
  PASSOS,
  SEM_PEGADINHA,
  WA_INDICACAO,
} from "@/lib/conteudo";
import { EMPRESA, INSTAGRAM_URL, LINKEDIN_URL, PRIVACY_URL, TERMS_URL, WA_GERAL, brl, economiaEstimada, whatsappLink } from "@/lib/config";

const EXEMPLO_CONTA = 1000;
const EXEMPLO_ECONOMIA = economiaEstimada(EXEMPLO_CONTA);

function CtaSimular({ children = "Simular minha economia", className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <a href="#simulador" className={`btn btn--sol ${className}`}>
      {children} <IconArrow />
    </a>
  );
}

export default function Home() {
  const wa = whatsappLink(WA_GERAL);
  return (
    <>
      <Rastreio />
      <a className="pular" href="#simulador">
        Ir para o simulador
      </a>

      {/* Dobra 1 — Hero */}
      <header className="hero">
        <div className="hero__topo wrap">
          <img className="hero__logo" src="/brand/acender-negativo.svg" alt="ACENDER, Energia que compensa" width={736} height={232} />
          <a className="hero__wa" href={wa} target="_blank" rel="noopener noreferrer" data-local="header">
            <IconWhatsApp /> <span>Falar no WhatsApp</span>
          </a>
        </div>

        <div className="hero__grade wrap">
          <div className="hero__texto">
            <p className="hero__tag">
              <Raios className="hero__tag-raios" /> Energia solar por assinatura para empresas da Bahia
            </p>
            <h1>
              Sua empresa pode pagar <span className="marca-sol">até 20% menos</span> na conta de energia. Sem obra e sem investimento.
            </h1>
            <p className="hero__sub">
              Você recebe créditos de energia solar das nossas usinas na Bahia direto na sua conta da Coelba. Nada muda na sua empresa, só o valor que você paga.
            </p>
            <div className="hero__acao">
              <CtaSimular className="btn--grande" />
              <p className="hero__micro">Leva menos de 1 minuto. Para empresas com conta a partir de R$ 300/mês.</p>
            </div>
            <ul className="checks hero__checks">
              <li>
                <IconCheck /> Sem instalar painel, sem obra e sem investimento
              </li>
              <li>
                <IconCheck /> Sem taxa de adesão e sem fidelidade
              </li>
              <li>
                <IconCheck /> Você continua com a Coelba e só paga depois de receber os créditos
              </li>
            </ul>
            <a className="link-wa" href={wa} target="_blank" rel="noopener noreferrer" data-local="hero">
              <IconWhatsApp /> Prefere falar agora? Chame no WhatsApp
            </a>
          </div>

          <div className="hero__visual">
            <picture>
              <source media="(max-width: 699px)" srcSet="/img/dono-oficina-560.webp" />
              <img
                className="hero__foto"
                src="/img/dono-oficina-1000.webp"
                alt="Dono de oficina sorrindo com uma folha de papel na mão, em pé no balcão do seu negócio"
                width={1000}
                height={1250}
                fetchPriority="high"
              />
            </picture>
            <ContaPapel
              className="conta--hero"
              titulo="Exemplo de simulação"
              marca="Conta de energia de uma empresa"
              linhas={[
                { rotulo: "Conta de energia hoje", valor: `${brl(EXEMPLO_CONTA)}/mês` },
                { rotulo: "Créditos de energia solar", valor: "direto na conta", destaque: true },
              ]}
              economia={brl(EXEMPLO_ECONOMIA)}
              economiaAno={brl(EXEMPLO_ECONOMIA * 12)}
            />
          </div>
        </div>
      </header>

      <main>
        {/* Faixa de credibilidade */}
        <section className="cred" aria-label="A ACENDER em números">
          <ul className="cred__lista wrap">
            {CREDIBILIDADE.map((c) => (
              <li key={c.legenda}>
                <p className="cred__numero">
                  {c.pre ? <span className="cred__pre">{c.pre} </span> : null}
                  {c.numero}
                  {c.pos ? <span className="cred__pos"> {c.pos}</span> : null}
                </p>
                <p className="cred__legenda">{c.legenda}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Dobra 2 — A dor da conta alta */}
        <section className="dor" aria-labelledby="dor-titulo">
          <div className="dor__grade wrap">
            <div className="dor__foto">
              <img
                src="/img/dono-bar-1400.webp"
                srcSet="/img/dono-bar-800.webp 800w, /img/dono-bar-1400.webp 1400w"
                sizes="(max-width: 899px) 100vw, 50vw"
                alt="Dono de bar sentado no balcão, lendo com atenção uma conta em papel"
                width={1400}
                height={933}
                loading="lazy"
              />
            </div>
            <div className="dor__texto">
              <h2 id="dor-titulo">A conta de energia virou um dos maiores custos fixos do seu negócio?</h2>
              <p>
                Freezer ligado 24 horas, câmara fria, balcão refrigerado, máquina que não pode parar. Todo mês a conta chega mais alta e corta direto na sua margem.
                E as saídas que aparecem quase sempre pedem dinheiro na frente: comprar painel solar, fazer obra, esperar anos para o investimento se pagar.
              </p>
              <p>Se o imóvel é alugado, piorou: instalar painel nem é opção.</p>
              <ul className="dor__icones">
                <li>
                  <IconFreezer /> Equipamento ligado o dia todo
                </li>
                <li>
                  <IconContaSubindo /> Conta subindo todo mês
                </li>
                <li>
                  <IconPlacaCusto /> Painel exige investimento e obra
                </li>
              </ul>
              <p className="dor__fecho">Existe um jeito de economizar sem mexer em nada disso.</p>
            </div>
          </div>
        </section>

        {/* Dobra 3 — Como funciona */}
        <section className="como" aria-labelledby="como-titulo">
          <img className="como__fundo" src="/img/usina-estradas-2000.webp" srcSet="/img/usina-estradas-1000.webp 1000w, /img/usina-estradas-2000.webp 2000w" sizes="100vw" alt="" width={2000} height={1498} loading="lazy" />
          <div className="como__conteudo wrap">
            <div className="como__cabeca">
              <h2 id="como-titulo">Como funciona, em 3 passos</h2>
              <p>A energia é gerada nas nossas usinas solares na Bahia e vira crédito na sua conta da Coelba.</p>
            </div>
            <ol className="linha">
              {PASSOS.map((p, i) => (
                <li key={p.titulo} className="linha__passo">
                  <span className="linha__marco" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
            <CtaSimular>Quero ver minha economia</CtaSimular>
          </div>
        </section>

        {/* Dobra 4 — Sem obra, sem pegadinha */}
        <section className="regras" aria-labelledby="regras-titulo">
          <div className="wrap">
            <div className="regras__cabeca">
              <h2 id="regras-titulo">Economia sem dor de cabeça e sem letra miúda</h2>
              <p>Tudo o que você precisa saber antes de assinar, sem asterisco.</p>
            </div>
            <ul className="regras__folha">
              {SEM_PEGADINHA.map((r) => (
                <li key={r.titulo}>
                  <IconCheck className="regras__check" />
                  <div>
                    <h3>{r.titulo}</h3>
                    <p>{r.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="centro">
              <CtaSimular />
            </div>
          </div>
        </section>

        {/* Dobra 5 — Para quem é */}
        <section className="quem-e" aria-labelledby="quem-e-titulo">
          <div className="wrap">
            <h2 id="quem-e-titulo">Feito para quem tem comércio ou pequena indústria na Bahia</h2>
            <div className="quem-e__colunas">
              <div className="quem-e__sim">
                <h3>É para você se</h3>
                <ul className="checks">
                  {PARA_VOCE.map((t) => (
                    <li key={t}>
                      <IconCheck /> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="quem-e__nao">
                <h3>Ainda não é para você se</h3>
                <ul className="xs">
                  {AINDA_NAO.map((t) => (
                    <li key={t}>
                      <IconX /> {t}
                    </li>
                  ))}
                </ul>
                <p className="quem-e__micro">
                  Não sabe qual é o seu grupo? Sem problema. Mande a conta pelo simulador que a gente confere para você.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dobra 6 — Simulador */}
        <section className="simulador" id="simulador" aria-labelledby="sim-titulo">
          <div className="simulador__grade wrap">
            <div className="simulador__cabeca">
              <Raios className="simulador__raios" />
              <h2 id="sim-titulo">Descubra quanto sua empresa pode economizar</h2>
              <p>Responda 4 perguntas rápidas e veja sua economia estimada na hora.</p>
              <ul className="simulador__notas">
                <li>
                  <IconCheck /> Sem compromisso e sem custo
                </li>
                <li>
                  <IconCheck /> Não precisa instalar nada
                </li>
              </ul>
            </div>
            <div className="simulador__painel">
              <Simulador />
            </div>
          </div>
        </section>

        {/* Dobra 7 — Quem é a ACENDER */}
        <section className="acender" aria-labelledby="acender-titulo">
          <div className="acender__grade wrap">
            <div className="acender__texto">
              <h2 id="acender-titulo">Quem constrói as usinas é quem cuida da sua economia</h2>
              <p>
                A ACENDER constrói usinas solares na Bahia desde 2021. Já são 40 usinas no estado. Nós cuidamos de tudo: do terreno à construção, da conexão com a Coelba à gestão dos créditos que chegam na sua conta.
              </p>
              <p>Por isso você não fala com intermediário. Fala com quem gera a energia e acompanha cada kWh que entra na sua fatura.</p>
              <ul className="acender__destaques">
                <li>
                  <IconUsina /> Empresa baiana, com usinas próprias no estado
                </li>
                <li>
                  <IconConexao /> Projetos aprovados e conectados à Coelba
                </li>
                <li>
                  <IconConversa /> Atendimento direto pelo WhatsApp, com gente de verdade
                </li>
              </ul>
            </div>
            <figure className="acender__foto">
              <img
                src="/img/usina-alto-1000.webp"
                srcSet="/img/usina-alto-1000.webp 1000w, /img/usina-alto-2000.webp 2000w"
                sizes="(max-width: 899px) 100vw, 50vw"
                alt="Usina solar vista do alto, com fileiras de painéis em meio à vegetação"
                width={2000}
                height={1487}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* Indique e ganhe: programa de indicação com cashback */}
        <section className="indica" aria-labelledby="indica-titulo">
          <div className="indica__grade wrap">
            <p className="indica__selo">
              <Raios className="hero__tag-raios" /> Indique e ganhe
            </p>
            <h2 id="indica-titulo">
              Conhece outro negócio que paga caro na conta de energia? Indique e ganhe{" "}
              <span className="marca-sol">20% de cashback</span>.
            </h2>
            <p className="indica__sub">
              Quando a empresa que você indicar virar cliente ACENDER, você recebe de volta 20% do valor da primeira fatura dela. Ela começa a economizar e você ganha junto.
            </p>
            <ol className="linha linha--vertical indica__passos">
              {INDICACAO.map((p, i) => (
                <li key={p.titulo} className="linha__passo">
                  <span className="linha__marco" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
            <p className="indica__apoio">Não há limite de indicações. Quanto mais negócios você indicar, mais cashback recebe.</p>
            <a
              className="btn btn--sol btn--grande indica__cta"
              href={whatsappLink(WA_INDICACAO)}
              target="_blank"
              rel="noopener noreferrer"
              data-local="indicacao"
            >
              <IconWhatsApp /> Quero indicar uma empresa
            </a>
            <ContaPapel
              className="conta--indica"
              titulo="Indique e ganhe"
              marca="Cashback para quem indicou"
              linhas={[
                { rotulo: "Empresa indicada virou cliente", valor: "sim" },
                { rotulo: "Primeira fatura ACENDER dela", valor: "paga", destaque: true },
              ]}
              economiaRotulo="Seu cashback"
              prefixo=""
              economia="20%"
              sufixo="do valor da fatura dela"
            />
          </div>
        </section>

        {/* Dobra 9 — Perguntas frequentes (Dobra 8, depoimentos, entra quando houver depoimentos reais) */}
        <section className="faq" aria-labelledby="faq-titulo">
          <div className="faq__grade wrap">
            <h2 id="faq-titulo">Perguntas frequentes</h2>
            <div className="faq__lista">
              {FAQ.map((f) => (
                <details key={f.p}>
                  <summary>
                    <span>{f.p}</span>
                    <IconPlus className="faq__mais" />
                  </summary>
                  <p>{f.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Dobra 10 — CTA final */}
        <section className="final" aria-labelledby="final-titulo">
          <div className="final__conteudo wrap">
            <Raios className="final__raios" />
            <h2 id="final-titulo">Cada mês sem a ACENDER é dinheiro a menos no caixa da sua empresa</h2>
            <p>Leva menos de 1 minuto para ver quanto sua empresa pode economizar. Sem compromisso, sem custo e sem precisar instalar nada.</p>
            <div className="final__acoes">
              <a href="#simulador" className="btn btn--azul btn--grande">
                Simular minha economia agora <IconArrow />
              </a>
              <a className="btn btn--contorno btn--grande" href={wa} target="_blank" rel="noopener noreferrer" data-local="cta-final">
                <IconWhatsApp /> Falar no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="rodape__grade wrap">
          <div>
            <img className="rodape__logo" src="/brand/acender-negativo.svg" alt="ACENDER, Energia que compensa" width={736} height={232} loading="lazy" />
            <p className="rodape__linha">Energia solar por assinatura para empresas da Bahia</p>
            {EMPRESA.razaoSocial || EMPRESA.cnpj ? (
              <p className="rodape__empresa">
                {[EMPRESA.razaoSocial, EMPRESA.cnpj && `CNPJ ${EMPRESA.cnpj}`].filter(Boolean).join(" - ")}
                {EMPRESA.endereco ? (
                  <>
                    <br />
                    {EMPRESA.endereco}
                  </>
                ) : null}
              </p>
            ) : null}
          </div>
          <nav className="rodape__links" aria-label="Links institucionais">
            {PRIVACY_URL ? <a href={PRIVACY_URL}>Política de Privacidade</a> : null}
            {TERMS_URL ? <a href={TERMS_URL}>Termos de Uso</a> : null}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <IconInstagram /> <span>Instagram @cbenergia.acender</span>
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              <IconLinkedIn /> <span>LinkedIn CB Engenharia de Energia</span>
            </a>
          </nav>
        </div>
        <p className="rodape__aviso wrap">{AVISO_LEGAL}</p>
        <p className="rodape__aviso-extra wrap">{AVISO_INDICACAO}</p>
        <p className="rodape__credito wrap">Imagens ilustrativas.</p>
        <div className="rodape__assinatura wrap">
          <p className="rodape__agencia">
            Desenvolvido e gerenciado por
            <img src="/brand/v4-oliveira-branco.png" alt="V4 Oliveira & Co" width={454} height={122} loading="lazy" />
          </p>
          <p className="rodape__copyright">
            Copyright © {new Date().getFullYear()} ACENDER · CB Serviços de Engenharia de Energia. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      <WhatsAppFlutuante />
    </>
  );
}

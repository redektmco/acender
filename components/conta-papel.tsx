import { Raios } from "./icons";

type Linha = { rotulo: string; valor: string; destaque?: boolean };

/** Papel de conta de luz: o objeto da página. Imprime uma vez ao aparecer. */
export function ContaPapel({
  titulo,
  marca,
  linhas,
  economia,
  economiaAno,
  rodape,
  className = "",
}: {
  titulo: string;
  marca: string;
  linhas: Linha[];
  economia: string;
  economiaAno?: string;
  rodape?: string;
  className?: string;
}) {
  return (
    <figure className={`conta ${className}`}>
      <div className="conta__papel">
        <header className="conta__topo">
          <Raios className="conta__raios" />
          <div>
            <p className="conta__titulo">{titulo}</p>
            <p className="conta__marca">{marca}</p>
          </div>
        </header>
        <dl className="conta__linhas">
          {linhas.map((l) => (
            <div key={l.rotulo} className={l.destaque ? "is-destaque" : undefined}>
              <dt>{l.rotulo}</dt>
              <dd>{l.valor}</dd>
            </div>
          ))}
        </dl>
        <div className="conta__economia">
          <p className="conta__economia-rotulo">Economia estimada</p>
          <p className="conta__economia-valor">
            <span className="conta__ate">até</span> <strong>{economia}</strong>
            <span className="conta__mes">/mês</span>
          </p>
          {economiaAno ? <p className="conta__ano">até {economiaAno} por ano</p> : null}
        </div>
        {rodape ? <figcaption className="conta__rodape">{rodape}</figcaption> : null}
      </div>
    </figure>
  );
}

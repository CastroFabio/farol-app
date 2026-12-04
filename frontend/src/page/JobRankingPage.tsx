interface j {
  id: number;
  t: string;
  c: string;
  portais: string[];
  loc: string;
  tipo: string;
  score: number;
  stack: string[];
  why: string;
  url: string;
  status: string;
  mod?: undefined;
}

const JobRankingPage = () => {
  return (
    <div className="wrap">
      <header>
        <h1 id="h1">Ranking de vagas</h1>
        <span className="sub" id="sub"></span>
      </header>
      <nav aria-label="Páginas">
        <a href="#ranking" aria-current="page">
          Ranking
        </a>
        <a href="#candidaturas">Candidaturas</a>
        <a href="#configuracoes">Configurações</a>
      </nav>

      <div id="v-rank">
        <section className="filters" aria-label="Filtros">
          <label className="search">
            Buscar
            <input
              id="q"
              type="search"
              placeholder="Título, empresa ou tecnologia"
            />
          </label>
          <label>
            Modalidade
            <select id="mod">
              <option value="">Todas</option>
              <option>Remoto</option>
              <option>Híbrido</option>
              <option>Niterói</option>
              <option>Rio de Janeiro</option>
            </select>
          </label>
          <label>
            Tipo
            <select id="tipo">
              <option value="">Todos</option>
              <option>Estágio</option>
              <option>Júnior</option>
            </select>
          </label>
          <label>
            Portal
            <select id="portal">
              <option value="">Todos</option>
              <option>LinkedIn</option>
              <option>Gupy</option>
              <option>Indeed</option>
              <option>Vagas.com</option>
              <option>Catho</option>
              <option>Programathor</option>
            </select>
          </label>
          <label>
            Nota mínima da IA: <span id="minv">0</span>
            <input id="min" type="range" min="0" max="100" step="5" value="0" />
          </label>
        </section>

        <div className="tabs">
          <button className="tab" data-view="fila" aria-pressed="true">
            Fila
          </button>
          <button className="tab" data-view="salva" aria-pressed="false">
            Salvas
          </button>
          <button className="tab" data-view="aplicada" aria-pressed="false">
            Aplicadas
          </button>
          <span className="count" id="count"></span>
        </div>

        <div className="split">
          <div className="list" id="list"></div>
        </div>
      </div>
      <div id="v-pipe" hidden></div>
      <div id="v-cfg" hidden>
        <section id="cfg-coleta"></section>
        <section id="cfg-crit"></section>
      </div>
    </div>
  );
};

export default JobRankingPage;

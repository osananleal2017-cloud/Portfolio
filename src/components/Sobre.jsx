export default function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Conheça</span>
          <h2 className="section-title">Sobre Mim</h2>
        </div>
        <div className="sobre-grid">
          <div className="sobre-card sobre-card--destaque">
            <div className="sobre-card-icon">
              <i className="fas fa-user-tie"></i>
            </div>
            <h3>Perfil Profissional</h3>
            <p>
              Profissional dedicado ao desenvolvimento web, com visão estratégica e foco em resultados.
              Aliando tecnologia e inovação para entregar soluções que superem expectativas.
            </p>
          </div>
          <div className="sobre-card">
            <div className="sobre-card-icon">
              <i className="fas fa-code"></i>
            </div>
            <h3>Experiência</h3>
            <p>
              Com domínio em front-end e back-end, trabalho com as tecnologias mais modernas
              para criar aplicações responsivas e eficientes.
            </p>
          </div>
          <div className="sobre-card">
            <div className="sobre-card-icon">
              <i className="fas fa-rocket"></i>
            </div>
            <h3>Visão</h3>
            <p>
              Acredito que a tecnologia é uma ferramenta poderosa para transformar negócios.
              Cada projeto é uma oportunidade de criar algo extraordinário.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

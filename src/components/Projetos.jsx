import { projetos } from '../data/projetos.js'

export default function Projetos() {
  return (
    <section id="projetos" className="projetos">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Portfólio</span>
          <h2 className="section-title">Projetos</h2>
        </div>
        <div className="projetos-grid" id="projetosContainer">
          {projetos.map(p => (
            <div className="projeto-card" key={p.id}>
              <div className="projeto-header">
                <span className="projeto-icone">{p.icone}</span>
              </div>
              <div className="projeto-conteudo">
                <h3 className="projeto-titulo">{p.titulo}</h3>
                <p className="projeto-descricao">{p.descricao}</p>
                <div className="projeto-tecnologias">
                  {p.tecnologias.map(t => (
                    <span className="tech-tag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="projeto-links">
                  {p.githubLink && (
                    <a href={p.githubLink} target="_blank" rel="noopener" className="projeto-link">
                      <i className="fab fa-github"></i> GitHub
                    </a>
                  )}
                  {p.demoLink && (
                    <a href={p.demoLink} target="_blank" rel="noopener" className="projeto-link">
                      <i className="fas fa-external-link-alt"></i> Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Hero() {
  const handleClick = (e, href) => {
    e.preventDefault()
    const target = document.getElementById(href.substring(1))
    if (target) {
      const pos = target.getBoundingClientRect().top + window.pageYOffset - 80
      window.scrollTo({ top: pos, behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-image">
        <img src="/perfil.jpg" alt="Osanan José Leal" className="hero-foto" />
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <p className="hero-greeting">Olá, eu sou</p>
        <h2 className="hero-name">Osanan José<br />Leal</h2>
        <div className="hero-divider"></div>
        <p className="hero-role">Desenvolvedor Web</p>
        <p className="hero-description">
          Construindo soluções digitais com precisão, estratégia e excelência técnica.
        </p>
        <div className="hero-actions">
          <a href="#projetos" className="btn btn-gold" onClick={(e) => handleClick(e, '#projetos')}>Meus Projetos</a>
          <a href="#contato" className="btn btn-outline" onClick={(e) => handleClick(e, '#contato')}>Fale Comigo</a>
        </div>
        <div className="hero-social">
          <a href="https://github.com/osananleal2017-cloud" target="_blank" rel="noopener" aria-label="GitHub">
            <i className="fab fa-github"></i>
          </a>
          <a href="mailto:osananleal2017@gmail.com" aria-label="Email">
            <i className="fas fa-envelope"></i>
          </a>
        </div>
      </div>
    </section>
  )
}

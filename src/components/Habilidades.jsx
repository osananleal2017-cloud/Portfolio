import { useEffect, useRef } from 'react'

const habilidades = [
  { icone: 'fab fa-html5', nome: 'HTML5', percent: 90 },
  { icone: 'fab fa-css3-alt', nome: 'CSS3', percent: 85 },
  { icone: 'fab fa-js', nome: 'JavaScript', percent: 80 },
  { icone: 'fab fa-react', nome: 'React', percent: 75 },
  { icone: 'fab fa-node', nome: 'Node.js', percent: 70 },
  { icone: 'fab fa-git-alt', nome: 'Git', percent: 85 },
]

export default function Habilidades() {
  const ref = useRef(null)

  useEffect(() => {
    const barras = ref.current?.querySelectorAll('.hab-progresso') || []
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const barra = entry.target
          const width = barra.getAttribute('data-width')
          barra.style.width = width + '%'
          observer.unobserve(barra)
        }
      })
    }, { threshold: 0.3 })
    barras.forEach(b => observer.observe(b))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="habilidades" className="habilidades">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Competências</span>
          <h2 className="section-title">Tecnologias</h2>
        </div>
        <div className="hab-grid" ref={ref}>
          {habilidades.map(h => (
            <div className="hab-item" key={h.nome}>
              <div className="hab-barra">
                <div className="hab-progresso" data-width={h.percent}>
                  <i className={h.icone}></i>
                  <span className="hab-nome">{h.nome}</span>
                  <span className="hab-percent">{h.percent}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

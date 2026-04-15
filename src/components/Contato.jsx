import { useState } from 'react'

export default function Contato() {
  const [form, setForm] = useState({ nome: '', email: '', mensagem: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Obrigado, ${form.nome}! Sua mensagem foi enviada com sucesso.`)
    setForm({ nome: '', email: '', mensagem: '' })
  }

  return (
    <section id="contato" className="contato">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Conversa</span>
          <h2 className="section-title">Contato</h2>
        </div>
        <div className="contato-wrapper">
          <div className="contato-info">
            <h3>Vamos trabalhar juntos?</h3>
            <p>Estou disponível para novos projetos e parcerias. Entre em contato e vamos criar algo incrível.</p>
            <div className="contato-dados">
              <div className="contato-dado">
                <i className="fas fa-envelope"></i>
                <a href="mailto:osananleal2017@gmail.com">osananleal2017@gmail.com</a>
              </div>
              <div className="contato-dado">
                <i className="fab fa-github"></i>
                <a href="https://github.com/osananleal2017-cloud" target="_blank" rel="noopener">@osananleal2017-cloud</a>
              </div>
            </div>
          </div>
          <form className="contato-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nome">Nome</label>
                <input type="text" id="nome" name="nome" required value={form.nome} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required value={form.email} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="mensagem">Mensagem</label>
              <textarea id="mensagem" name="mensagem" rows="5" required value={form.mensagem} onChange={handleChange}></textarea>
            </div>
            <button type="submit" className="btn btn-gold btn-full">Enviar Mensagem</button>
          </form>
        </div>
      </div>
    </section>
  )
}

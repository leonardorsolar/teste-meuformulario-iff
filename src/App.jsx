import { useState } from 'react'
import './App.css'

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
}

function App() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [feedback, setFeedback] = useState({ type: '', message: '' })

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFeedback({ type: '', message: '' })

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
    }

    if (!payload.name || !payload.email || !payload.password) {
      setFeedback({
        type: 'error',
        message: 'Preencha todos os campos antes de cadastrar.',
      })
      return
    }

    try {
      setIsSubmitting(true)

      const response = await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`Falha na requisicao: ${response.status}`)
      }

      setFormData(INITIAL_FORM)
      setFeedback({
        type: 'success',
        message: 'Usuario cadastrado com sucesso.',
      })
    } catch (error) {
      console.error('Erro ao cadastrar usuario:', error)
      setFeedback({
        type: 'error',
        message: 'Nao foi possivel cadastrar agora. Tente novamente.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="page">
      <main className="main-content">
        <section className="register-card" aria-labelledby="register-title">
          <header className="card-header">
            <h1 id="register-title">Criar Conta</h1>
            <p>Insira seus dados para acessar a plataforma TechCore.</p>
          </header>

          <form className="register-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Nome completo</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Ex: Joao Silva"
              value={formData.name}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="email@exemplo.com"
              value={formData.email}
              onChange={handleInputChange}
              required
            />

            <label htmlFor="password">Senha</label>
            <div className="password-wrapper">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {showPassword ? (
                    <path d="M3.2 4.6L2 5.8l4 4.1C4 11.3 2.5 13 1.7 14.2a1.2 1.2 0 0 0 0 1.2C3 17.5 6.4 21 12 21c2 0 3.8-.5 5.3-1.3l3.5 3.5 1.2-1.2L3.2 4.6Zm8.8 4.9c1.4 0 2.5 1.1 2.5 2.5 0 .5-.1.9-.4 1.3l-3.4-3.4c.4-.2.8-.4 1.3-.4Zm8.4 4.7c-.8 1.3-2.3 3-4.3 4.3l-1.4-1.4a4.2 4.2 0 0 0-5.8-5.8L7.4 9.8A10.4 10.4 0 0 1 12 9c5.6 0 9 3.5 10.3 5.2.3.4.3.9 0 1.2Z" />
                  ) : (
                    <path d="M12 5c5.7 0 9.2 3.6 10.5 5.4a2.7 2.7 0 0 1 0 3.2C21.2 15.4 17.7 19 12 19s-9.2-3.6-10.5-5.4a2.7 2.7 0 0 1 0-3.2C2.8 8.6 6.3 5 12 5Zm0 2c-4.8 0-7.8 3-9 4.7a.7.7 0 0 0 0 .6C4.2 14 7.2 17 12 17s7.8-3 9-4.7a.7.7 0 0 0 0-.6C19.8 10 16.8 7 12 7Zm0 2.3a3.7 3.7 0 1 1 0 7.4 3.7 3.7 0 0 1 0-7.4Zm0 2a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Z" />
                  )}
                </svg>
              </button>
            </div>

            <button type="submit" className="submit-button" disabled={isSubmitting}>
              {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
            </button>

            {feedback.message ? (
              <p className={`feedback ${feedback.type}`} role="status">
                {feedback.message}
              </p>
            ) : null}
          </form>

          <footer className="card-footer">
            <p>
              Ja tem uma conta? <a href="#">Entrar</a>
            </p>
          </footer>
        </section>
      </main>

      <footer className="page-footer">
        <strong>TechCore Platform</strong>
        <span>© 2024 TechCore Solutions. All rights reserved.</span>
        <nav aria-label="Links do rodape">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </nav>
      </footer>
    </div>
  )
}

export default App

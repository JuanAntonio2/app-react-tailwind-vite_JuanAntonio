import { useState } from 'react'
import Button from './Button'

const inputClasses =
  'bg-background-50 border border-background-300 text-body-950 text-sm rounded-lg focus:ring-1 focus:ring-primary-500 focus:border-primary-500 focus:outline-none block w-full px-3 py-2.5 shadow-xs placeholder:text-body-400'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="w-full max-w-sm bg-white p-6 border border-background-200 rounded-lg shadow-xs">
      <form onSubmit={handleSubmit}>
        <h5 className="text-xl font-semibold text-body-950 mb-6">Inicia sesión</h5>
        <div className="mb-4">
          <label htmlFor="email" className="block mb-2.5 text-sm font-medium text-body-950">
            Correo electrónico
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClasses}
            placeholder="nombre@correo.com"
            required
          />
        </div>
        <div>
          <label htmlFor="password" className="block mb-2.5 text-sm font-medium text-body-950">
            Contraseña
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClasses}
            placeholder="•••••••••"
            required
          />
        </div>
        <div className="flex items-start my-6">
          <div className="flex items-center">
            <input
              id="remember"
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="w-4 h-4 accent-primary-600"
            />
            <label htmlFor="remember" className="ms-2 text-sm font-medium text-body-950">
              Recordarme
            </label>
          </div>
          <a href="#" className="ms-auto text-sm font-medium text-primary-700 hover:underline">
            ¿Has olvidado la contraseña?
          </a>
        </div>
        <Button type="submit" color="primary" className="w-full mb-3">
          Iniciar sesión
        </Button>
        <div className="text-sm font-medium text-body-700">
          ¿No tienes cuenta?{' '}
          <a href="#" className="text-primary-700 hover:underline">
            Regístrate
          </a>
        </div>
        {sent && (
          <p className="mt-4 text-sm font-medium text-success-700">Sesión iniciada con {email}</p>
        )}
      </form>
    </div>
  )
}

export default LoginForm

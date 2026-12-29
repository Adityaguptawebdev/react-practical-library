import { useState } from 'react'
import { getUsers } from './userStorage.js'

export default function LoginForm({ onLogin, onGoToRegister }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const user = getUsers().find(
      (item) => item.email === email && item.password === password
    )

    if (user) {
      onLogin(user)
    } else {
      setError('Invalid email or password')
    }
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <p>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            required
          />
        </p>
        <p>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            required
          />
        </p>
        <button type="submit">Login</button>
      </form>
      <p>{error}</p>
      <button onClick={onGoToRegister}>Create new account</button>
    </div>
  )
}

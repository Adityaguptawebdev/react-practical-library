import { useState } from 'react'
import { getUsers, saveUser } from './userStorage.js'

export default function RegisterForm({ onGoToLogin }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [message, setMessage] = useState('')

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const emailExists = getUsers().some((user) => user.email === formData.email)
    if (emailExists) {
      setMessage('Email is already registered')
      return
    }

    saveUser(formData)
    setFormData({ name: '', email: '', password: '' })
    setMessage('Registration successful. Please login.')
  }

  return (
    <div>
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <p>
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
        </p>
        <p>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
        </p>
        <p>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password (min 6)"
            minLength={6}
            required
          />
        </p>
        <button type="submit">Register</button>
      </form>
      <p>{message}</p>
      <button onClick={onGoToLogin}>Go to login</button>
    </div>
  )
}

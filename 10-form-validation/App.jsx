import { useState } from 'react'
import { validateForm } from './validateForm.js'

const emptyForm = { name: '', email: '', phone: '', password: '', confirmPassword: '' }

export default function App() {
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validateForm(formData)
    setErrors(newErrors)

    // No keys in the object means no errors
    if (Object.keys(newErrors).length === 0) {
      setMessage('Form submitted successfully')
      setFormData(emptyForm)
    } else {
      setMessage('')
    }
  }

  return (
    <div>
      <h1>Form Validation</h1>
      {/* noValidate turns off browser validation so that our own messages are shown */}
      <form onSubmit={handleSubmit} noValidate>
        <p>
          <label>
            Name: <input name="name" value={formData.name} onChange={handleChange} />
          </label>
          <span style={{ color: 'red' }}> {errors.name}</span>
        </p>
        <p>
          <label>
            Email: <input type="email" name="email" value={formData.email} onChange={handleChange} />
          </label>
          <span style={{ color: 'red' }}> {errors.email}</span>
        </p>
        <p>
          <label>
            Phone: <input name="phone" value={formData.phone} onChange={handleChange} />
          </label>
          <span style={{ color: 'red' }}> {errors.phone}</span>
        </p>
        <p>
          <label>
            Password:{' '}
            <input type="password" name="password" value={formData.password} onChange={handleChange} />
          </label>
          <span style={{ color: 'red' }}> {errors.password}</span>
        </p>
        <p>
          <label>
            Confirm Password:{' '}
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </label>
          <span style={{ color: 'red' }}> {errors.confirmPassword}</span>
        </p>
        <button type="submit">Submit</button>
      </form>
      <p>{message}</p>
    </div>
  )
}

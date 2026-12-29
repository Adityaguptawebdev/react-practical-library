import { useState } from 'react'

const emptyForm = { name: '', email: '', gender: '', course: 'BCA', agree: false }

export default function App() {
  const [formData, setFormData] = useState(emptyForm)
  const [submittedData, setSubmittedData] = useState(null)

  // One function handles every input with the help of its "name" attribute
  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmittedData(formData)
    setFormData(emptyForm)
  }

  return (
    <div>
      <h1>Student Form</h1>
      <form onSubmit={handleSubmit}>
        <p>
          <label>
            Name: <input name="name" value={formData.name} onChange={handleChange} required />
          </label>
        </p>
        <p>
          <label>
            Email:{' '}
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </label>
        </p>
        <p>
          Gender:
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === 'Male'}
              onChange={handleChange}
              required
            />
            Male
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === 'Female'}
              onChange={handleChange}
            />
            Female
          </label>
        </p>
        <p>
          <label>
            Course:{' '}
            <select name="course" value={formData.course} onChange={handleChange}>
              <option value="BCA">BCA</option>
              <option value="MCA">MCA</option>
              <option value="BTech">BTech</option>
            </select>
          </label>
        </p>
        <p>
          <label>
            <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange} />
            I agree to the terms
          </label>
        </p>
        <button type="submit">Submit</button>
      </form>

      {submittedData && (
        <div>
          <h2>Submitted Data</h2>
          <p>Name: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
          <p>Gender: {submittedData.gender}</p>
          <p>Course: {submittedData.course}</p>
          <p>Agreed: {submittedData.agree ? 'Yes' : 'No'}</p>
        </div>
      )}
    </div>
  )
}

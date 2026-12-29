import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:5002/api/students'
const emptyForm = { name: '', course: '' }

export default function App() {
  const [students, setStudents] = useState([])
  const [formData, setFormData] = useState(emptyForm)
  const [editId, setEditId] = useState(null) // null = add mode, id = edit mode
  const [error, setError] = useState('')

  useEffect(() => {
    loadStudents()
  }, [])

  // Server sends { message }. If there is no response, the server is not running.
  function showError(err) {
    setError(err.response?.data?.message || 'Cannot connect to server. Is the backend running?')
  }

  // READ
  async function loadStudents() {
    try {
      const response = await axios.get(API_URL)
      setStudents(response.data)
      setError('')
    } catch (err) {
      showError(err)
    }
  }

  // CREATE or UPDATE
  async function handleSubmit(event) {
    event.preventDefault()
    try {
      if (editId === null) {
        await axios.post(API_URL, formData)
      } else {
        await axios.put(`${API_URL}/${editId}`, formData)
      }
      resetForm()
      loadStudents()
    } catch (err) {
      showError(err)
    }
  }

  // DELETE
  async function deleteStudent(id) {
    try {
      await axios.delete(`${API_URL}/${id}`)
      if (id === editId) resetForm()
      loadStudents()
    } catch (err) {
      showError(err)
    }
  }

  function startEdit(student) {
    setEditId(student._id)
    setFormData({ name: student.name, course: student.course })
  }

  function resetForm() {
    setEditId(null)
    setFormData(emptyForm)
  }

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  return (
    <div>
      <h1>Student CRUD with MongoDB</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
        <input
          name="course"
          value={formData.course}
          onChange={handleChange}
          placeholder="Course"
          required
        />
        <button type="submit">{editId === null ? 'Add' : 'Update'}</button>
        {editId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>
      {error && <p>{error}</p>}

      <ul>
        {students.map((student) => (
          <li key={student._id}>
            {student.name} - {student.course}{' '}
            <button onClick={() => startEdit(student)}>Edit</button>
            <button onClick={() => deleteStudent(student._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

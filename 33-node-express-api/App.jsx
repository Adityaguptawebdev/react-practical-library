import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:5001/api/students'

export default function App() {
  const [students, setStudents] = useState([])
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    async function getStudents() {
      try {
        const response = await fetch(API_URL)
        setStudents(await response.json())
      } catch {
        setError('Cannot connect to server. Is the backend running?')
      }
    }

    getStudents()
  }, [])

  async function addStudent(event) {
    event.preventDefault()

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })
      const data = await response.json()

      if (!response.ok) {
        setError(data.message)
        return
      }
      setStudents([...students, data])
      setName('')
      setError('')
    } catch {
      setError('Cannot connect to server. Is the backend running?')
    }
  }

  return (
    <div>
      <h1>Students from Express API</h1>
      <form onSubmit={addStudent}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Student name"
        />
        <button type="submit">Add</button>
      </form>
      {error && <p>{error}</p>}
      <ul>
        {students.map((student) => (
          <li key={student.id}>{student.name}</li>
        ))}
      </ul>
    </div>
  )
}

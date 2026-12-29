import { useState } from 'react'

const students = ['Aman', 'Priya', 'Rahul', 'Sneha', 'Rohit', 'Anjali']

export default function App() {
  const [searchText, setSearchText] = useState('')

  const filteredStudents = students.filter((student) =>
    student.toLowerCase().includes(searchText.trim().toLowerCase())
  )

  return (
    <div>
      <h1>Search Students</h1>
      <input
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Search by name"
      />

      <ul>
        {filteredStudents.map((student) => (
          <li key={student}>{student}</li>
        ))}
      </ul>

      {filteredStudents.length === 0 && <p>No student found</p>}
    </div>
  )
}

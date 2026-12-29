import { useState } from 'react'
import Pagination from './Pagination.jsx'

// Creates 23 students: Student 1, Student 2 ... Student 23
const students = Array.from({ length: 23 }, (_, index) => `Student ${index + 1}`)
const ITEMS_PER_PAGE = 5

export default function App() {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(students.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentStudents = students.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  return (
    <div>
      <h1>Pagination</h1>
      <ul>
        {currentStudents.map((student) => (
          <li key={student}>{student}</li>
        ))}
      </ul>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  )
}

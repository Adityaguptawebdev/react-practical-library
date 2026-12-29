import { useState } from 'react'
import StudentForm from './StudentForm.jsx'
import StudentTable from './StudentTable.jsx'

const emptyForm = { name: '', course: '' }

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Aman', course: 'BCA' },
    { id: 2, name: 'Priya', course: 'MCA' },
  ])
  const [formData, setFormData] = useState(emptyForm)
  const [editId, setEditId] = useState(null) // null = add mode, id = edit mode

  function handleSubmit(event) {
    event.preventDefault()

    if (editId === null) {
      // CREATE
      setStudents([...students, { id: Date.now(), ...formData }])
    } else {
      // UPDATE
      setStudents(
        students.map((student) =>
          student.id === editId ? { ...student, ...formData } : student
        )
      )
    }
    resetForm()
  }

  function startEdit(student) {
    setEditId(student.id)
    setFormData({ name: student.name, course: student.course })
  }

  // DELETE
  function deleteStudent(id) {
    setStudents(students.filter((student) => student.id !== id))
    if (id === editId) resetForm()
  }

  function resetForm() {
    setEditId(null)
    setFormData(emptyForm)
  }

  return (
    <div>
      <h1>Student CRUD</h1>
      <StudentForm
        formData={formData}
        setFormData={setFormData}
        isEditing={editId !== null}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />
      {/* READ */}
      <StudentTable students={students} onEdit={startEdit} onDelete={deleteStudent} />
    </div>
  )
}

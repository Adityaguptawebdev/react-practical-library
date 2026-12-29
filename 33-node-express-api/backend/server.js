import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5001

app.use(cors()) // allows the React app (another port) to call this API
app.use(express.json()) // converts JSON body into req.body

// Data is in memory, so it resets when the server restarts
let students = [
  { id: 1, name: 'Aman' },
  { id: 2, name: 'Priya' },
]

app.get('/', (req, res) => {
  res.send('Server is running')
})

// READ all
app.get('/api/students', (req, res) => {
  res.json(students)
})

// READ one
app.get('/api/students/:id', (req, res) => {
  // req.params.id is a string, so convert it to a number
  const student = students.find((item) => item.id === Number(req.params.id))
  if (!student) return res.status(404).json({ message: 'Student not found' })
  res.json(student)
})

// CREATE
app.post('/api/students', (req, res) => {
  const name = req.body?.name?.trim()
  if (!name) return res.status(400).json({ message: 'Name is required' })

  const newStudent = { id: Date.now(), name }
  students.push(newStudent)
  res.status(201).json(newStudent)
})

// UPDATE
app.put('/api/students/:id', (req, res) => {
  const student = students.find((item) => item.id === Number(req.params.id))
  if (!student) return res.status(404).json({ message: 'Student not found' })

  const name = req.body?.name?.trim()
  if (!name) return res.status(400).json({ message: 'Name is required' })

  student.name = name
  res.json(student)
})

// DELETE
app.delete('/api/students/:id', (req, res) => {
  const id = Number(req.params.id)
  const exists = students.some((item) => item.id === id)
  if (!exists) return res.status(404).json({ message: 'Student not found' })

  students = students.filter((item) => item.id !== id)
  res.json({ message: 'Student deleted' })
})

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))

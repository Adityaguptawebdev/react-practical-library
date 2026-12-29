import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import Student from './models/Student.js'

const app = express()
const PORT = 5002
const MONGO_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/practicaldb'

app.use(cors())
app.use(express.json())

// CREATE
app.post('/api/students', async (req, res) => {
  const { name, course } = req.body || {}
  const student = await Student.create({ name, course })
  res.status(201).json(student)
})

// READ
app.get('/api/students', async (req, res) => {
  const students = await Student.find()
  res.json(students)
})

// UPDATE
app.put('/api/students/:id', async (req, res) => {
  const { name, course } = req.body || {}
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { name, course },
    { returnDocument: 'after', runValidators: true } // return updated data, check schema rules
  )
  if (!student) return res.status(404).json({ message: 'Student not found' })
  res.json(student)
})

// DELETE
app.delete('/api/students/:id', async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id)
  if (!student) return res.status(404).json({ message: 'Student not found' })
  res.json({ message: 'Student deleted' })
})

// Express 5 sends errors of async routes here automatically
app.use((err, req, res, next) => {
  // ValidationError = missing field, CastError = wrong id format
  const isUserMistake = err.name === 'ValidationError' || err.name === 'CastError'
  res.status(isUserMistake ? 400 : 500).json({ message: err.message })
})

// Start the server only after the database is connected
try {
  await mongoose.connect(MONGO_URL)
  console.log('MongoDB connected')
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
} catch (err) {
  console.log('MongoDB connection failed:', err.message)
  process.exit(1)
}

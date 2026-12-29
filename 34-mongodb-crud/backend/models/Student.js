import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  course: { type: String, required: true, trim: true },
})

// Model "Student" uses the "students" collection
export default mongoose.model('Student', studentSchema)

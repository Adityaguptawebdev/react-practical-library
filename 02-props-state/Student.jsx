import { useState } from 'react'

// name and course are props (come from parent), marks is state (own data)
export default function Student({ name, course }) {
  const [marks, setMarks] = useState(0)

  return (
    <div>
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Marks: {marks}</p>
      <button onClick={() => setMarks(marks + 10)}>Add 10 marks</button>
    </div>
  )
}

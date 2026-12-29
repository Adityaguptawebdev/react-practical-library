import { useState } from 'react'
import Student from './Student.jsx'

export default function App() {
  const [course, setCourse] = useState('React.js')

  return (
    <div>
      <h1>Props and State</h1>
      <button onClick={() => setCourse('Node.js')}>Change course to Node.js</button>

      <Student name="Aman" course={course} />
      <Student name="Priya" course={course} />
    </div>
  )
}

import { useState } from 'react'
import ChildProfile from './ChildProfile.jsx'

export default function App() {
  const [city, setCity] = useState('Delhi')
  const student = { name: 'Rahul', age: 20 }
  const skills = ['HTML', 'CSS', 'React']

  return (
    <div>
      <h1>Parent Component</h1>
      <label>
        City: <input value={city} onChange={(event) => setCity(event.target.value)} />
      </label>

      {/* string, object and array passed as props */}
      <ChildProfile city={city} student={student} skills={skills}>
        <p>This paragraph is passed as children.</p>
      </ChildProfile>
    </div>
  )
}

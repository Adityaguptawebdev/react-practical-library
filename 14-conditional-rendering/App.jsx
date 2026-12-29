import { useState } from 'react'
import Result from './Result.jsx'

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [messageCount, setMessageCount] = useState(0)
  const [marks, setMarks] = useState('')

  return (
    <div>
      <h1>Conditional Rendering</h1>

      <h2>1. Ternary operator</h2>
      {isLoggedIn ? <p>Welcome, Student!</p> : <p>Please login</p>}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>

      <h2>2. && operator</h2>
      <button onClick={() => setMessageCount(messageCount + 1)}>New message</button>
      {messageCount > 0 && <p>You have {messageCount} messages</p>}

      <h2>3. if-else with return</h2>
      <label>
        Marks:{' '}
        <input type="number" value={marks} onChange={(event) => setMarks(event.target.value)} />
      </label>
      <Result marks={marks} />
    </div>
  )
}

import { useEffect, useState } from 'react'
import WindowWidth from './WindowWidth.jsx'

export default function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [showWidth, setShowWidth] = useState(true)

  // 1. No dependency array: runs after every render
  useEffect(() => {
    console.log('Runs after every render')
  })

  // 2. Empty array: runs only once, after the first render
  useEffect(() => {
    console.log('Runs only once')
  }, [])

  // 3. With dependency: runs on first render and when count changes
  useEffect(() => {
    console.log('Runs when count changes:', count)
    document.title = `Count: ${count}`
  }, [count])

  return (
    <div>
      <h1>useEffect Example</h1>
      <p>Open the browser console and look at the tab title.</p>

      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>

      <p>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Type here (count effect will not run)"
        />
      </p>

      <button onClick={() => setShowWidth(!showWidth)}>Show / Hide window width</button>
      {showWidth && <WindowWidth />}
    </div>
  )
}

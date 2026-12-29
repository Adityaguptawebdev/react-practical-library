import { useEffect, useState } from 'react'

// Same lifecycle with useEffect
export default function HookLifecycle() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log('Hook: mounted')
    return () => console.log('Hook: unmounted')
  }, [])

  // Also runs once on mount, not only on update
  useEffect(() => {
    console.log('Hook: count is', count)
  }, [count])

  return (
    <div>
      <h2>Functional component</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Update hook</button>
    </div>
  )
}

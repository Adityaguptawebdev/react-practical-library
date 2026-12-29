import { useState } from 'react'
import ClassLifecycle from './ClassLifecycle.jsx'
import HookLifecycle from './HookLifecycle.jsx'

export default function App() {
  const [show, setShow] = useState(true)

  return (
    <div>
      <h1>React Lifecycle</h1>
      <p>Open the browser console to see the order of methods.</p>
      <button onClick={() => setShow(!show)}>{show ? 'Unmount' : 'Mount'}</button>

      {show && <ClassLifecycle />}
      {show && <HookLifecycle />}
    </div>
  )
}

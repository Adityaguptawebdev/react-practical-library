import { useRef } from 'react'

// Use 1: access a DOM element directly
export default function FocusInput() {
  const inputRef = useRef(null)

  return (
    <div>
      <h2>Focus input</h2>
      <input ref={inputRef} placeholder="Click the button to focus me" />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </div>
  )
}

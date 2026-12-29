import { useState } from 'react'

export default function ChildForm({ onSendMessage }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onSendMessage(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Child Component</h2>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Type a message"
      />
      <button type="submit">Send to parent</button>
    </form>
  )
}

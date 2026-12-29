import { useState } from 'react'
import ChildForm from './ChildForm.jsx'

export default function App() {
  const [message, setMessage] = useState('')

  // Parent gives this function to the child. Child calls it with data.
  function receiveMessage(childMessage) {
    setMessage(childMessage)
  }

  return (
    <div>
      <h1>Parent Component</h1>
      <p>Message from child: {message || 'No message yet'}</p>
      <ChildForm onSendMessage={receiveMessage} />
    </div>
  )
}

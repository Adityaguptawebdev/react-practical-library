import { useEffect, useState } from 'react'

// Runs once, when the component loads
function getSavedNotes() {
  const savedNotes = localStorage.getItem('notes')
  return savedNotes ? JSON.parse(savedNotes) : []
}

export default function App() {
  const [notes, setNotes] = useState(getSavedNotes)
  const [text, setText] = useState('')

  // Save whenever notes change
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  function addNote(event) {
    event.preventDefault()
    if (text.trim() === '') return
    setNotes([...notes, { id: Date.now(), text: text.trim() }])
    setText('')
  }

  return (
    <div>
      <h1>Notes with Local Storage</h1>
      <form onSubmit={addNote}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Write a note"
        />
        <button type="submit">Save</button>
      </form>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>{note.text}</li>
        ))}
      </ul>

      <button onClick={() => setNotes([])}>Clear all</button>
      <p>Refresh the page. Notes will still be here.</p>
    </div>
  )
}

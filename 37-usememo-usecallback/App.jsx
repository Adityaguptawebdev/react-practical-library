import { useCallback, useMemo, useState } from 'react'
import AddButton from './AddButton.jsx'

export default function App() {
  const [numbers, setNumbers] = useState([1, 2, 3])
  const [text, setText] = useState('')

  // useMemo remembers a VALUE. Recalculated only when numbers change.
  const total = useMemo(() => {
    console.log('Calculating total')
    return numbers.reduce((sum, number) => sum + number, 0)
  }, [numbers])

  // useCallback remembers a FUNCTION, so AddButton gets the same prop every time
  const addNumber = useCallback(() => {
    setNumbers((previous) => [...previous, previous.length + 1])
  }, [])

  return (
    <div>
      <h1>useMemo and useCallback</h1>
      <p>Numbers: {numbers.join(', ')}</p>
      <p>Total: {total}</p>
      <AddButton onAdd={addNumber} />

      <p>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Type here and check the console"
        />
      </p>
    </div>
  )
}

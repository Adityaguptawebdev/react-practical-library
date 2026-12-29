import { useReducer } from 'react'
import { counterReducer, initialState } from './counterReducer.js'

export default function App() {
  const [state, dispatch] = useReducer(counterReducer, initialState)

  return (
    <div>
      <h1>useReducer Counter</h1>
      <h2>Count: {state.count}</h2>
      <button onClick={() => dispatch({ type: 'increment' })}>Increment</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>Decrement</button>
      <button onClick={() => dispatch({ type: 'add', payload: 5 })}>Add 5</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  )
}

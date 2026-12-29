import useCounter from './hooks/useCounter.js'
import useToggle from './hooks/useToggle.js'
import useFetch from './hooks/useFetch.js'

export default function App() {
  const { count, increment, decrement, reset } = useCounter(5)
  const [isVisible, toggleVisible] = useToggle(false)
  const { data: users, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users')

  return (
    <div>
      <h1>Custom Hooks</h1>

      <h2>useCounter</h2>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>

      <h2>useToggle</h2>
      <button onClick={toggleVisible}>{isVisible ? 'Hide' : 'Show'}</button>
      {isVisible && <p>Now you can see me</p>}

      <h2>useFetch</h2>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {users && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

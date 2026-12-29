import { useEffect, useRef, useState } from 'react'

// Use 2: store a value (interval id) without causing a re-render
export default function Stopwatch() {
  const [seconds, setSeconds] = useState(0)
  const intervalRef = useRef(null)

  function start() {
    if (intervalRef.current !== null) return // already running
    intervalRef.current = setInterval(() => {
      setSeconds((previous) => previous + 1)
    }, 1000)
  }

  function stop() {
    clearInterval(intervalRef.current)
    intervalRef.current = null
  }

  function reset() {
    stop()
    setSeconds(0)
  }

  // Stop the interval when the component is removed
  useEffect(() => stop, [])

  return (
    <div>
      <h2>Stopwatch: {seconds} seconds</h2>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

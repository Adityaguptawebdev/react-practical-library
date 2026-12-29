import { useEffect, useState } from 'react'

const START_SECONDS = 10

export default function CountdownTimer() {
  const [secondsLeft, setSecondsLeft] = useState(START_SECONDS)
  const [isRunning, setIsRunning] = useState(false)

  // Every change of secondsLeft starts one new 1-second timeout, until it reaches 0
  useEffect(() => {
    if (!isRunning || secondsLeft === 0) return

    const timeoutId = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000)
    return () => clearTimeout(timeoutId)
  }, [isRunning, secondsLeft])

  function resetTimer() {
    setIsRunning(false)
    setSecondsLeft(START_SECONDS)
  }

  return (
    <div>
      <h1>Countdown Timer</h1>
      <h2>{secondsLeft === 0 ? 'Time is up!' : `${secondsLeft} seconds`}</h2>
      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)}>Pause</button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  )
}

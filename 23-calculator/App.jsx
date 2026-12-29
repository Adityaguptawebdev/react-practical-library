import { useState } from 'react'
import { calculate } from './calculate.js'

const buttons = [
  '7', '8', '9', '/',
  '4', '5', '6', '*',
  '1', '2', '3', '-',
  '0', '.', '=', '+',
]

export default function App() {
  const [display, setDisplay] = useState('0')
  const [firstNumber, setFirstNumber] = useState(null)
  const [operator, setOperator] = useState(null)
  // true = the next digit starts a new number instead of joining the old one
  const [startNewNumber, setStartNewNumber] = useState(true)

  function clearAll(newDisplay = '0') {
    setDisplay(newDisplay)
    setFirstNumber(null)
    setOperator(null)
    setStartNewNumber(true)
  }

  function handleDigit(digit) {
    if (startNewNumber) {
      setDisplay(digit === '.' ? '0.' : digit)
      setStartNewNumber(false)
      return
    }
    if (digit === '.' && display.includes('.')) return // only one decimal point
    setDisplay(display === '0' && digit !== '.' ? digit : display + digit)
  }

  function handleOperator(newOperator) {
    if (display === 'Error') return

    let currentValue = Number(display)

    // For 2 + 3 + 4: when the second + is clicked, first solve 2 + 3
    if (operator !== null && !startNewNumber) {
      currentValue = calculate(firstNumber, currentValue, operator)
      if (!Number.isFinite(currentValue)) return clearAll('Error')
      setDisplay(String(currentValue))
    }

    setFirstNumber(currentValue)
    setOperator(newOperator)
    setStartNewNumber(true)
  }

  function handleEqual() {
    if (operator === null) return
    const result = calculate(firstNumber, Number(display), operator)
    // Division by zero gives Infinity or NaN
    clearAll(Number.isFinite(result) ? String(result) : 'Error')
  }

  function handleClick(button) {
    if (button === '=') handleEqual()
    else if (['+', '-', '*', '/'].includes(button)) handleOperator(button)
    else handleDigit(button)
  }

  return (
    <div>
      <h1>Calculator</h1>
      <input value={display} readOnly aria-label="Display" />
      <button onClick={() => clearAll()}>C</button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 50px)' }}>
        {buttons.map((button) => (
          <button key={button} onClick={() => handleClick(button)}>
            {button}
          </button>
        ))}
      </div>
    </div>
  )
}

export function calculate(first, second, operator) {
  let result

  if (operator === '+') result = first + second
  if (operator === '-') result = first - second
  if (operator === '*') result = first * second
  if (operator === '/') result = first / second

  // In JavaScript 0.1 + 0.2 = 0.30000000000000004, so remove the extra decimals
  return Number(result.toFixed(10))
}

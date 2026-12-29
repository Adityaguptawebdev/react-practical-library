export default function Result({ marks }) {
  if (marks === '') {
    return <p>Enter marks to see the result</p>
  }

  if (Number(marks) >= 40) {
    return <p>Result: Pass</p>
  }

  return <p>Result: Fail</p>
}

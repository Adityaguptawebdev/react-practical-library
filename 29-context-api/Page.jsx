import ThemeButton from './ThemeButton.jsx'
import ThemeText from './ThemeText.jsx'

// Page does not receive or pass any theme props
export default function Page() {
  return (
    <div>
      <h1>Context API</h1>
      <ThemeText />
      <ThemeButton />
    </div>
  )
}

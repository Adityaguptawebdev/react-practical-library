import { useTheme } from './ThemeContext.jsx'

export default function ThemeButton() {
  const { toggleTheme } = useTheme()

  return <button onClick={toggleTheme}>Change theme</button>
}

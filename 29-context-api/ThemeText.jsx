import { useTheme } from './ThemeContext.jsx'

export default function ThemeText() {
  const { theme } = useTheme()

  const style =
    theme === 'light'
      ? { background: 'white', color: 'black' }
      : { background: 'black', color: 'white' }

  return <p style={style}>Current theme: {theme}</p>
}

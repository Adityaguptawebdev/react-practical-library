import { createContext, useContext, useState } from 'react'

// Step 1: create the context
const ThemeContext = createContext(null)

// Step 2: provider gives the value to all components inside it
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Step 3: small helper to read the value
export function useTheme() {
  return useContext(ThemeContext)
}

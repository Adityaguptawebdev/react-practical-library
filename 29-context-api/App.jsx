import { ThemeProvider } from './ThemeContext.jsx'
import Page from './Page.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <Page />
    </ThemeProvider>
  )
}

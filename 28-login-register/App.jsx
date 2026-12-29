import { useState } from 'react'
import LoginForm from './LoginForm.jsx'
import RegisterForm from './RegisterForm.jsx'

export default function App() {
  const [page, setPage] = useState('login')
  const [loggedInUser, setLoggedInUser] = useState(null)

  if (loggedInUser) {
    return (
      <div>
        <h1>Welcome, {loggedInUser.name}</h1>
        <button onClick={() => setLoggedInUser(null)}>Logout</button>
      </div>
    )
  }

  if (page === 'register') {
    return <RegisterForm onGoToLogin={() => setPage('login')} />
  }

  return <LoginForm onLogin={setLoggedInUser} onGoToRegister={() => setPage('register')} />
}

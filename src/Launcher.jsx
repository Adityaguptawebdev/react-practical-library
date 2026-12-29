// This file only opens the practicals. It is NOT part of any exam answer.
import { lazy, Suspense } from 'react'

// Vite finds every "NN-name/App.jsx" folder automatically
const files = import.meta.glob('../[0-9]*/App.jsx')

const practicals = Object.keys(files).map((path) => ({
  name: path.split('/')[1],
  Component: lazy(files[path]),
}))

// The choice is kept in sessionStorage because the router practicals change the URL
function openPractical(name) {
  sessionStorage.setItem('practical', name)
  window.location.href = '/'
}

function goBack() {
  sessionStorage.removeItem('practical')
  window.location.href = '/'
}

export default function Launcher() {
  const selectedName = sessionStorage.getItem('practical')
  const selected = practicals.find((item) => item.name === selectedName)

  if (!selected) {
    return (
      <div>
        <h1>React Practical Library</h1>
        <ul>
          {practicals.map((item) => (
            <li key={item.name}>
              <button onClick={() => openPractical(item.name)}>{item.name}</button>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div>
      <button onClick={goBack}>Back to list</button> {selected.name}
      <hr />
      <Suspense fallback={<p>Loading...</p>}>
        <selected.Component />
      </Suspense>
    </div>
  )
}

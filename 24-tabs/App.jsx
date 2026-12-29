import Tabs from './Tabs.jsx'

const tabs = [
  { title: 'HTML', content: 'HTML gives structure to a web page.' },
  { title: 'CSS', content: 'CSS gives style to a web page.' },
  { title: 'React', content: 'React is a JavaScript library for building UI.' },
]

export default function App() {
  return (
    <div>
      <h1>Tabs</h1>
      <Tabs tabs={tabs} />
    </div>
  )
}

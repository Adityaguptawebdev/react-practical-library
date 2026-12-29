import Accordion from './Accordion.jsx'

const questions = [
  { id: 1, question: 'What is React?', answer: 'A JavaScript library for building UI.' },
  { id: 2, question: 'What is JSX?', answer: 'HTML-like syntax inside JavaScript.' },
  { id: 3, question: 'What is a Hook?', answer: 'A function that lets us use React features.' },
]

export default function App() {
  return (
    <div>
      <h1>Accordion</h1>
      <Accordion items={questions} />
    </div>
  )
}

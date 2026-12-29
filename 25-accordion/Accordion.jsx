import { useState } from 'react'

export default function Accordion({ items }) {
  const [openId, setOpenId] = useState(null) // null = all closed

  // Clicking the open item closes it, clicking another item opens that one
  function toggleItem(id) {
    setOpenId(openId === id ? null : id)
  }

  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>
          <button onClick={() => toggleItem(item.id)}>
            {openId === item.id ? '-' : '+'} {item.question}
          </button>
          {openId === item.id && <p>{item.answer}</p>}
        </div>
      ))}
    </div>
  )
}

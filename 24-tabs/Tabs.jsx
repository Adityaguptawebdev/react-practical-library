import { useState } from 'react'

export default function Tabs({ tabs }) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div>
      {tabs.map((tab, index) => (
        <button
          key={tab.title}
          onClick={() => setActiveIndex(index)}
          style={{ fontWeight: index === activeIndex ? 'bold' : 'normal' }}
        >
          {tab.title}
        </button>
      ))}
      <p>{tabs[activeIndex].content}</p>
    </div>
  )
}

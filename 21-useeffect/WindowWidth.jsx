import { useEffect, useState } from 'react'

export default function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth)

  // 4. Cleanup: the returned function runs when the component is removed
  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      console.log('Cleanup done')
    }
  }, [])

  return <p>Window width: {width}px</p>
}

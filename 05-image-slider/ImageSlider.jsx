import { useEffect, useState } from 'react'

export default function ImageSlider({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  // % brings the index back to 0 after the last image
  function showNext() {
    setCurrentIndex((currentIndex + 1) % images.length)
  }

  // + images.length avoids a negative index on the first image
  function showPrevious() {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length)
  }

  // Automatic sliding: wait 3 seconds, then move to the next image.
  // The effect runs again whenever currentIndex changes, so sliding continues.
  useEffect(() => {
    const timerId = setTimeout(() => {
      setCurrentIndex((currentIndex + 1) % images.length)
    }, 3000)

    return () => clearTimeout(timerId)
  }, [currentIndex, images.length])

  return (
    <div>
      <img src={images[currentIndex]} alt={`Slide ${currentIndex + 1}`} width="400" />
      <p>
        {currentIndex + 1} / {images.length}
      </p>
      <button onClick={showPrevious}>Previous</button>
      <button onClick={showNext}>Next</button>
    </div>
  )
}

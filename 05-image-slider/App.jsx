import ImageSlider from './ImageSlider.jsx'
import slide1 from './images/slide1.svg'
import slide2 from './images/slide2.svg'
import slide3 from './images/slide3.svg'

const images = [slide1, slide2, slide3]

export default function App() {
  return (
    <div>
      <h1>Image Slider</h1>
      <ImageSlider images={images} />
    </div>
  )
}

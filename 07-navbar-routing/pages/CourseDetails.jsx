import { useParams } from 'react-router-dom'

export default function CourseDetails() {
  // courseName matches ":courseName" in the route path
  const { courseName } = useParams()

  return <h1>Course: {courseName}</h1>
}

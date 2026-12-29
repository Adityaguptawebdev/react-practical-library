import { Link } from 'react-router-dom'

const courses = ['react', 'node', 'mongodb']

export default function Courses() {
  return (
    <div>
      <h1>Courses Page</h1>
      <ul>
        {courses.map((course) => (
          <li key={course}>
            <Link to={`/courses/${course}`}>{course}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

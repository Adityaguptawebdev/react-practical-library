const subjects = ['HTML', 'CSS', 'JavaScript', 'React']

const students = [
  { id: 101, name: 'Aman', marks: 85 },
  { id: 102, name: 'Priya', marks: 92 },
  { id: 103, name: 'Rahul', marks: 78 },
]

export default function App() {
  return (
    <div>
      <h1>List Rendering</h1>

      <h2>Array of strings</h2>
      <ul>
        {subjects.map((subject) => (
          <li key={subject}>{subject}</li>
        ))}
      </ul>

      <h2>Array of objects</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function ChildProfile({ city, student, skills, children }) {
  return (
    <div>
      <h2>Child Component</h2>
      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>City: {city}</p>
      <p>Skills: {skills.join(', ')}</p>
      {children}
    </div>
  )
}

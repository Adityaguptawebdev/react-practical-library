export default function StudentForm({ formData, setFormData, isEditing, onSubmit, onCancel }) {
  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  return (
    <form onSubmit={onSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
        required
      />
      <input
        name="course"
        value={formData.course}
        onChange={handleChange}
        placeholder="Course"
        required
      />
      <button type="submit">{isEditing ? 'Update' : 'Add'}</button>
      {isEditing && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  )
}

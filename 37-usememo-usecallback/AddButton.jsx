import { memo } from 'react'

// memo: re-render only when props change
const AddButton = memo(function AddButton({ onAdd }) {
  console.log('AddButton rendered')
  return <button onClick={onAdd}>Add number</button>
})

export default AddButton

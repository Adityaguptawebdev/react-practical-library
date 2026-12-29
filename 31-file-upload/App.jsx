import { useEffect, useState } from 'react'

const UPLOAD_URL = 'http://localhost:5003/upload'

export default function App() {
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [message, setMessage] = useState('')

  // Make a temporary URL for the image preview and free it when the file changes
  useEffect(() => {
    if (!file || !file.type.startsWith('image/')) {
      setPreviewUrl('')
      return
    }

    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  function handleFileChange(event) {
    setFile(event.target.files[0] || null)
    setMessage('')
  }

  async function handleUpload(event) {
    event.preventDefault()
    if (!file) {
      setMessage('Please select a file')
      return
    }

    const formData = new FormData()
    formData.append('file', file) // 'file' must match upload.single('file') in backend

    try {
      const response = await fetch(UPLOAD_URL, { method: 'POST', body: formData })
      const data = await response.json()
      setMessage(data.message)
    } catch {
      setMessage('Upload failed. Is the backend running?')
    }
  }

  return (
    <div>
      <h1>File Upload</h1>
      <form onSubmit={handleUpload}>
        <input type="file" onChange={handleFileChange} />
        <button type="submit">Upload</button>
      </form>

      {file && (
        <div>
          <p>Name: {file.name}</p>
          <p>Type: {file.type || 'unknown'}</p>
          <p>Size: {(file.size / 1024).toFixed(2)} KB</p>
        </div>
      )}
      {previewUrl && <img src={previewUrl} alt="Preview" width="200" />}
      <p>{message}</p>
    </div>
  )
}

import express from 'express'
import cors from 'cors'
import multer from 'multer'

const app = express()
const PORT = 5003

app.use(cors())

// Files are saved in the "uploads" folder, maximum size is 2 MB
const upload = multer({ dest: 'uploads/', limits: { fileSize: 2 * 1024 * 1024 } })

app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file received' })
  }
  res.json({ message: `${req.file.originalname} uploaded successfully` })
})

// Multer errors (for example: file too large) come here
app.use((err, req, res, next) => {
  res.status(400).json({ message: err.message })
})

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))

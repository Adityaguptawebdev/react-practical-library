import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = 'https://jsonplaceholder.typicode.com/posts'

export default function App() {
  const [posts, setPosts] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // GET request
  useEffect(() => {
    async function getPosts() {
      try {
        const response = await axios.get(API_URL, { params: { _limit: 5 } })
        setPosts(response.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    getPosts()
  }, [])

  // POST request
  async function addPost(event) {
    event.preventDefault()
    if (title.trim() === '') return

    try {
      setError('')
      const response = await axios.post(API_URL, { title: title.trim() })
      // This demo API always returns id 101, so we create our own unique id
      setPosts([{ ...response.data, id: Date.now() }, ...posts])
      setTitle('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div>
      <h1>Posts using Axios</h1>
      <form onSubmit={addPost}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Post title"
        />
        <button type="submit">Add post</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  )
}

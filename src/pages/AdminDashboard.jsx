import { useEffect, useState } from 'react'
import axios from 'axios'
import PostForm from '../components/PostForm'
import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  const [posts, setPosts] = useState([])
  const [editingPost, setEditingPost] = useState(null)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('inkwave_user')
    if (saved) {
      const parsed = JSON.parse(saved)
      setUser(parsed)
      if (parsed.role !== 'admin') {
        window.location.href = '/'
      }
    } else {
      window.location.href = '/'
    }
  }, [])

  useEffect(() => {
    if (user?.role === 'admin') {
      axios.get('/api/posts').then(res => setPosts(res.data.posts || []))
    }
  }, [user])

  if (!user || user.role !== 'admin') {
    return <div style={{textAlign: 'center', padding: '200px', fontSize: '3rem'}}>Access Denied</div>
  }

  return (
    <div className="container" style={{padding: '60px 20px'}}>
      <h1 style={{fontSize: '4.5rem', textAlign: 'center', marginBottom: '60px'}}>Admin Dashboard</h1>

      <PostForm editingPost={editingPost} setEditingPost={setEditingPost} setPosts={setPosts} />

      <h2 style={{fontSize: '3.5rem', margin: '80px 0 40px'}}>All Posts</h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px'}}>
        {posts.map(post => (
          <div key={post._id} className="post-card">
            {post.image && <img src={post.image} alt={post.title} />}
            <div className="post-content">
              <h3><Link to={`/post/${post.slug}`} style={{color: '#1A1A1A', textDecoration: 'none'}}>{post.title}</Link></h3>
              <p>By {post.author?.username}</p>
              <button onClick={() => setEditingPost(post)} className="btn-elegant" style={{marginTop: '20px'}}>
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import PostForm from '../components/PostForm'

export default function UserProfile() {
  const { username } = useParams()
  const [posts, setPosts] = useState([])
  const [editingPost, setEditingPost] = useState(null)
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('inkwave_user')
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser))
    }
  }, [])

  useEffect(() => {
    axios.get(`/api/users/${username}/posts`)
      .then(res => setPosts(res.data))
      .catch(err => console.error('Failed to load posts:', err))
  }, [username])

  const isOwner = currentUser?.username === username

  // Show loading or access denied
  if (!currentUser) {
    return <div style={{textAlign: 'center', padding: '200px', fontSize: '2rem'}}>
      Please login to view profiles
    </div>
  }

  if (!isOwner) {
    return <div style={{textAlign: 'center', padding: '200px', fontSize: '4rem'}}>
      Access Denied
    </div>
  }

  return (
    <div className="container" style={{padding: '60px 20px'}}>
      <h1 style={{fontSize: '4.5rem', textAlign: 'center', marginBottom: '60px'}}>
        {username}'s Profile
      </h1>

      <PostForm 
        editingPost={editingPost} 
        setEditingPost={setEditingPost} 
        setPosts={setPosts} 
      />

      <h2 style={{fontSize: '3.5rem', margin: '80px 0 40px'}}>
        Your Posts
      </h2>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px'}}>
        {posts.map(post => (
          <div key={post._id} className="post-card">
            {post.image && <img src={post.image} alt={post.title} />}
            <div className="post-content">
              <h3>
                <Link to={`/post/${post.slug}`} style={{color: '#1A1A1A', textDecoration: 'none'}}>
                  {post.title}
                </Link>
              </h3>
              <p>{post.excerpt || 'No excerpt'}</p>
              <button 
                onClick={() => setEditingPost(post)} 
                className="btn-elegant" 
                style={{marginTop: '20px'}}
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
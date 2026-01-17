import { useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function Search() {
  const query = new URLSearchParams(useLocation().search).get('q')
  const [posts, setPosts] = useState([])

  useEffect(() => {
    if (query) {
      axios.get(`/api/search?q=${query}`)
        .then(res => setPosts(res.data))
        .catch(err => console.error(err))
    }
  }, [query])

  return (
    <div className="container" style={{padding: '60px 20px'}}>
      <h1 style={{fontSize: '4.5rem', textAlign: 'center', marginBottom: '60px'}}>Search Results for "{query}"</h1>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px'}}>
        {posts.map(post => (
          <div key={post._id} className="post-card">
            {post.image && <img src={post.image} alt={post.title} />}
            <div className="post-content">
              <h3><Link to={`/post/${post.slug}`} style={{color: '#1A1A1A', textDecoration: 'none'}}>{post.title}</Link></h3>
              <p>{post.excerpt || 'No excerpt'}</p>
              <div className="post-meta">
                By {post.author?.username} • {new Date(post.date).toLocaleDateString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
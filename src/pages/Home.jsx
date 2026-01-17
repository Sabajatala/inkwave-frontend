import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function Home() {
  const [posts, setPosts] = useState([])
  const [trending, setTrending] = useState([])
  const [categories, setCategories] = useState([])

  useEffect(() => {
    // Fetch all posts (for any other use if needed)
    axios.get('/api/posts')
      .then(res => setPosts(res.data.posts || []))
      .catch(err => console.error('Failed to load posts:', err))

    // Fetch trending posts
    axios.get('/api/trending')
      .then(res => setTrending(res.data || []))
      .catch(err => console.error('Failed to load trending:', err))

    // Fetch real categories from backend
    axios.get('/api/categories')
      .then(res => {
        const cats = res.data || []
        setCategories(cats)
      })
      .catch(err => {
        console.error('Failed to load categories:', err)
        // Optional: fallback to hardcoded if backend fails
        setCategories(['Technology', 'Lifestyle', 'Travel', 'Food', 'Art', 'Science', 'Philosophy', 'Culture'])
      })
  }, [])

 return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>Inkwave</h1>
          <p>A community of writers sharing stories, ideas, and inspiration</p>
          <Link to="/category" className="btn-elegant">Start Reading</Link>
        </div>
      </section>

      {/* About */}
      <section className="section about">
        <div className="container">
          <h2>About Inkwave</h2>
          <p>
            Inkwave is a multi-category blogging platform where writers from all walks of life come together to share their thoughts, experiences, and creativity. Join our community of storytellers and discover voices that inspire, challenge, and connect us.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="section categories">
        <div className="container">
          <h2>Explore Categories</h2>
          {categories.length === 0 ? (
            <p style={{textAlign: 'center', fontSize: '1.6rem', color: '#9ca3af', marginTop: '50px'}}>
              Loading categories...
            </p>
          ) : (
            <div className="category-grid">
              {categories.map((cat, index) => (
                <Link 
                  to={`/category/${cat.toLowerCase()}`} 
                  key={cat} 
                  className="category-card"
                  style={{
                    animation: 'fadeInUp 0.9s ease-out forwards',
                    animationDelay: `${index * 0.12}s`,
                    opacity: 0
                  }}
                >
                  <h3>{cat}</h3>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trending */}
      <section className="section trending">
        <div className="container">
          <h2>Trending Stories</h2>
          {trending.length === 0 ? (
            <p style={{textAlign: 'center', fontSize: '1.6rem', color: '#9ca3af', marginTop: '70px'}}>
              No trending stories yet — be the first to inspire the community.
            </p>
          ) : (
            <div className="trending-grid">
              {trending.map((post, index) => (
                <div 
                  key={post._id} 
                  className="post-card"
                  style={{
                    animation: 'fadeInUp 1.1s ease-out forwards',
                    animationDelay: `${index * 0.18}s`,
                    opacity: 0
                  }}
                >
                  {post.image ? (
                    <img src={post.image} alt={post.title} />
                  ) : (
                    <div style={{height: '320px', background: 'linear-gradient(135deg, #1e293b, #111827)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      <p style={{color: '#64748b', fontSize: '1.4rem'}}>No Image</p>
                    </div>
                  )}
                  <div className="post-content">
                    <h3>
                      <Link to={`/post/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>
                    <p>{post.excerpt || 'Click to read the full story...'}</p>
                    <div className="post-meta">
                      By {post.author?.username || 'Anonymous'} • {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
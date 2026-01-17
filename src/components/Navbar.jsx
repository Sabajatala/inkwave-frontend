import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('inkwave_user')
    if (saved) {
      setUser(JSON.parse(saved))
    }
  }, [])

  const logout = () => {
    localStorage.removeItem('inkwave_user')
    setUser(null)
    window.location.href = '/'
  }

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="logo">Inkwave</Link>
        <div className="nav-links">
          <input type="text" placeholder="Search posts..." />
          {user ? (
            <>
              <Link to={user.role === 'admin' ? '/admin/dashboard' : `/user/${user.username}`}>
                {user.role === 'admin' ? 'Admin Dashboard' : 'My Profile'}
              </Link>
              <button onClick={logout} className="btn-elegant" style={{background: '#DC2626'}}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/auth" className="btn-elegant">Login / Register</Link>
          )}
        </div>
      </div>
    </nav>
  )
}
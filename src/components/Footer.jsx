import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="logo-text">Inkwave</p>
        
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/category">Categories</Link>
          <Link to="/auth">Login</Link>
        </div>

        <p className="footer-copyright">&copy; 2025 Inkwave. All rights reserved.</p>
      </div>
    </footer>
  )
}
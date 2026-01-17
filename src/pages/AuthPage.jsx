import { useState } from 'react'
import axios from 'axios'

export default function AuthPage() {
  const [isSignup, setIsSignup] = useState(false)
  const [form, setForm] = useState({ username: '', password: '', email: '' })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')

    try {
      if (isSignup) {
        const registerData = { 
          username: form.username.trim(), 
          password: form.password.trim() 
        }
        if (form.email.trim()) registerData.email = form.email.trim()

        await axios.post('/api/auth/register', registerData)
        setMessage('Registered successfully! Please login.')
        setIsSignup(false)
        setForm({ username: '', password: '', email: '' })
      } else {
        // Login
        const res = await axios.post('/api/auth/login', {
          username: form.username.trim(),
          password: form.password.trim()
        })

        const { token, user } = res.data

        // Save BOTH token and user
        localStorage.setItem('inkwave_token', token)
        localStorage.setItem('inkwave_user', JSON.stringify(user))

        setMessage('Logged in successfully! Redirecting...')
        setTimeout(() => {
          window.location.href = '/'
        }, 1200)
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.')
    }
  }

  return (
    <div style={{maxWidth: '600px', margin: '100px auto', padding: '60px', background: 'white', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)'}}>
      <h1 style={{fontSize: '4rem', textAlign: 'center', marginBottom: '40px'}}>
        {isSignup ? 'Join Inkwave' : 'Welcome to Inkwave'}
      </h1>

      {message && <p style={{color: 'green', textAlign: 'center', marginBottom: '20px'}}>{message}</p>}
      {error && <p style={{color: 'red', textAlign: 'center', marginBottom: '20px'}}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          className="input-pretty"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({...form, username: e.target.value})}
          required
        />
        <input
          className="input-pretty"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({...form, password: e.target.value})}
          style={{marginTop: '20px'}}
          required
        />
        {isSignup && (
          <input
            className="input-pretty"
            type="email"
            placeholder="Email (optional)"
            value={form.email}
            onChange={(e) => setForm({...form, email: e.target.value})}
            style={{marginTop: '20px'}}
          />
        )}
        <button type="submit" className="btn-elegant" style={{width: '100%', marginTop: '40px'}}>
          {isSignup ? 'Create Account' : 'Login'}
        </button>
      </form>

      <p style={{textAlign: 'center', marginTop: '40px'}}>
        {isSignup ? 'Already have an account?' : 'New to Inkwave?'}
        <button 
          type="button"
          onClick={() => {
            setIsSignup(!isSignup)
            setMessage('')
            setError('')
            setForm({ username: '', password: '', email: '' })
          }}
          style={{background: 'none', border: 'none', color: '#2563EB', cursor: 'pointer', marginLeft: '10px'}}
        >
          {isSignup ? 'Login' : 'Sign Up'}
        </button>
      </p>
    </div>
  )
}
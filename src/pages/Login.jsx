import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../pages/Pages.css'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/userdetails')
  }

  return (
    <div className="page-container">
      <div className="page-card">

        <div className="login-body">
          <h1 className="login-title">Signin to your<br />PopX account</h1>
          <p className="login-subtitle">
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit,
          </p>

          <form onSubmit={handleSubmit} className="login-form">

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" name="email"
                placeholder="Enter email address"
                value={formData.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" name="password"
                placeholder="Enter password"
                value={formData.password} onChange={handleChange} />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" className="btn-login">Login</button>
          </form>
        </div>

        {/* Footer: ⌂  <  3 of 4  > */}
        <div className="page-footer">
          <span className="nav-home-icon" onClick={() => navigate('/')}>⌂</span>
          <button className="btn-nav" onClick={() => navigate('/signup')}>&#8249;</button>
          <span className="nav-page-label">3 of 4</span>
          <button className="btn-nav" onClick={() => navigate('/userdetails')}>&#8250;</button>
        </div>

      </div>
    </div>
  )
}

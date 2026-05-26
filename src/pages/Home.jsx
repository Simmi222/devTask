import { useNavigate } from 'react-router-dom'
import '../pages/Pages.css'
import './Home.css'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="page-container">
      <div className="page-card">

        {/* Empty space at top */}
        <div style={{ flex: 1 }} />

        {/* Content at bottom */}
        <div className="home-body">
          <h1 className="home-title">Welcome to PopX</h1>
          <p className="home-subtitle">
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit.
          </p>

          <button className="btn-create-account" onClick={() => navigate('/signup')}>
            Create Account
          </button>
          <button className="btn-login-main" onClick={() => navigate('/login')}>
            Already Registered? Login
          </button>
        </div>

        {/* Footer: ⌂  <  1 of 4  > */}
        <div className="page-footer">
          <span className="nav-home-icon" onClick={() => navigate('/')}>⌂</span>
          <button className="btn-nav" style={{ visibility: 'hidden' }}>&#8249;</button>
          <span className="nav-page-label">1 of 4</span>
          <button className="btn-nav" onClick={() => navigate('/signup')}>&#8250;</button>
        </div>

      </div>
    </div>
  )
}

export default Home
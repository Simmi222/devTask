import { useNavigate } from 'react-router-dom'
import profileImg from '../assets/marry_doe.png'
import '../pages/Pages.css'
import './Userdetails.css'

function Userdetails() {
  const navigate = useNavigate()

  return (
    <div className="page-container">
      <div className="page-card">

        {/* Profile section — NO heading, just profile directly */}
        <div className="profile-body">

          <div className="profile-row">
            <div className="avatar-wrapper">
              <img src={profileImg} alt="Marry Doe" className="avatar-img" />
              <div className="camera-badge">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 15.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zm7-11h-2.17l-1.24-1.35A1 1 0 0 0 14.86 2H9.14a1 1 0 0 0-.73.33L7.17 3.7V4.2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.2a2 2 0 0 0-2-1z" />
                </svg>
              </div>
            </div>

            <div className="profile-info">
              <p className="profile-name">Marry Doe</p>
              <p className="profile-email">Marry@Gmail.Com</p>
            </div>
          </div>

          {/* Bio text in purple */}
          <p className="profile-bio">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
            Dolore Magna Aliquyam Erat, Sed Diam
          </p>

        </div>

        {/* Footer: ⌂  <  4 of 4  > */}
        <div className="page-footer">
          <span className="nav-home-icon" onClick={() => navigate('/')}>⌂</span>
          <button className="btn-nav" onClick={() => navigate('/login')}>&#8249;</button>
          <span className="nav-page-label">4 of 4</span>
          <button className="btn-nav" style={{ visibility: 'hidden' }}>&#8250;</button>
        </div>

      </div>
    </div>
  )
}

export default Userdetails
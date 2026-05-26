import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../pages/Pages.css'
import './SignUp.css'

export default function SignUp() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '', phoneNumber: '', email: '',
    password: '', companyName: '', isAgency: 'yes'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem('userAccount', JSON.stringify({
      email: formData.email || '',
      password: formData.password || '',
      fullName: formData.fullName || '',
    }))
    navigate('/userdetails')
  }

  return (
    <div className="page-container">
      <div className="page-card">

        <div className="signup-body">
          <h1 className="signup-title">Create your<br />PopX account</h1>

          <form onSubmit={handleSubmit} className="signup-form">

            <div className="form-group">
              <label className="form-label">Full Name<span className="required">*</span></label>
              <input className="form-input" type="text" name="fullName"
                placeholder="Marry Doe" value={formData.fullName} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">Phone number<span className="required">*</span></label>
              <input className="form-input" type="tel" name="phoneNumber"
                placeholder="Marry Doe" value={formData.phoneNumber} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">Email address<span className="required">*</span></label>
              <input className="form-input" type="email" name="email"
                placeholder="Marry Doe" value={formData.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">Password<span className="required">*</span></label>
              <input className="form-input" type="password" name="password"
                placeholder="Marry Doe" value={formData.password} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label className="form-label">Company name</label>
              <input className="form-input" type="text" name="companyName"
                placeholder="Marry Doe" value={formData.companyName} onChange={handleChange} />
            </div>

            <div className="agency-group">
              <span className="agency-label">Are you an Agency?<span className="required">*</span></span>
              <div className="radio-options">
                <div className="radio-option">
                  <input type="radio" id="agencyYes" name="isAgency" value="yes"
                    checked={formData.isAgency === 'yes'} onChange={handleChange} />
                  <label htmlFor="agencyYes">Yes</label>
                </div>
                <div className="radio-option">
                  <input type="radio" id="agencyNo" name="isAgency" value="no"
                    checked={formData.isAgency === 'no'} onChange={handleChange} />
                  <label htmlFor="agencyNo">No</label>
                </div>
              </div>
            </div>

            <button type="submit" className="btn-create-account">Create Account</button>
          </form>
        </div>

        {/* Footer: ⌂  <  2 of 4  > */}
        <div className="page-footer">
          <span className="nav-home-icon" onClick={() => navigate('/')}>⌂</span>
          <button className="btn-nav" onClick={() => navigate('/')}>&#8249;</button>
          <span className="nav-page-label">2 of 4</span>
          <button className="btn-nav" onClick={() => navigate('/login')}>&#8250;</button>
        </div>

      </div>
    </div>
  )
}

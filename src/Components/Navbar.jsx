
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  return (
    <nav className="navbar navbar-expand-lg invitely-navbar" style={{
    backgroundColor: '#E8DDC9',
    padding: '20px 0'
  }}>
      <div className="container">

        <Link className="navbar-brand logo" to="/">
          INVITELY<span>.</span>
        </Link>

        <div className="d-flex gap-4 align-items-center">

          <Link to="/" className="nav-link-custom">
            Home
          </Link>

          <a href="/#about" className="nav-link-custom">
  About
</a>

          <a href="/#templates" className="nav-link-custom">
  Templates
</a>

          <Link to="/my-invitations" className="nav-link-custom">
            My Invitations
          </Link>

          <button
            className="nav-button"
            onClick={() => navigate('/create')}
          >
            Get Started
          </button>

        </div>
      </div>
    </nav>
  )
}

export default Navbar

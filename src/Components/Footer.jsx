
import React from 'react'

function Footer() {
  return (
    <footer className="invitely-footer">
      <div className="container py-5">

        <div className="row">

          <div className="col-md-5 mb-4">
            <h2 className="footer-logo">
              INVITELY<span>.</span>
            </h2>

            <p>
              Make every occasion special with beautiful
              digital invitations. Create, customize and
              share your special moments with everyone.
            </p>
          </div>

          <div className="col-md-3 mb-4">
            <h5>Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#templates">Templates</a></li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h5>Contact Us</h5>
            <p>Email: hello@invitely.com</p>
            <p>Create beautiful memories with INVITELY.</p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 INVITELY. All Rights Reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer


import React from 'react'
import { FaHeart, FaRing } from 'react-icons/fa'
import { FaCakeCandles, FaRibbon } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'

function Home() {
    const navigate = useNavigate()
  return (
    <div>
      {/* Navbar */}
  
     

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            {/* Left Content */}
            <div className="col-md-6 hero-content">
              <p className="small-heading">
                MAKE EVERY MOMENT SPECIAL
              </p>

              <h1>
                Invitations made
                <span> with love.</span>
              </h1>

              <p className="hero-description">
                Celebrate your special moments with beautiful
                digital invitations. Create, customize and share
                your invitations with the people you love.
              </p>

 <button
  className="main-button"
  onClick={() => navigate('/create')}
>
  Explore Invitations →
</button>

              <p className="hero-note">
                ✨ Beautiful designs for every special occasion
              </p>
            </div>

            {/* Right Content */}
            <div className="col-md-6">
              <div className="invitation-area">

                <div className="decoration decoration-one">
                  ✿
                </div>

                <div className="invitation-card">
                  <p className="card-top">YOU ARE INVITED TO</p>

                  <h2>Our Special Day</h2>

                  <div className="card-flower">❀</div>

                  <p className="card-message">
                    A beautiful celebration
                    filled with love and happiness.
                  </p>

                  <div className="card-line"></div>

                  <p className="card-date">SAVE THE DATE</p>
                  <h3>20 . 12 . 2026</h3>

                  <p className="card-location">
                    WITH LOVE, THE HOSTS
                  </p>
                </div>

                <div className="decoration decoration-two">
                  ✿
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section */}
     
<section className="hero-banner">
  <div className="hero-content">
    <p className="hero-small">WELCOME TO INVITELY</p>

    <h1>Make your moments memorable</h1>

    <p>
      From birthdays to weddings, create invitations
      that make every celebration feel more special.
    </p>
  </div>
</section>

<style>{`
  .hero-banner {
    min-height: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 60px 25px;

    background-image:
      linear-gradient(
        rgba(255, 239, 239, 0.25),
        rgba(255, 239, 239, 0.25)
      ),
      url('/wedding-background.png');

    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  }

  .hero-content {
    max-width: 850px;
    color: #632d42;
  }

  .hero-small {
    letter-spacing: 4px;
    font-weight: bold;
  }

  .hero-content h1 {
    font-family: Georgia, serif;
    font-size: 44px;
    margin: 20px 0;
  }

  .hero-content p {
    font-size: 18px;
  }

  @media (max-width: 600px) {
    .hero-banner {
      min-height: 400px;
    }

    .hero-content h1 {
      font-size: 30px;
    }
  }
`}</style>


      {/* Templates Section */}
      
<section id="templates" style={{
  backgroundColor: '#f8e9e8',
  padding: '80px 0',
  textAlign: 'center'
}}>
  <div className="container">

    <p style={{
      letterSpacing: '4px',
      color: '#805b65',
      fontWeight: 'bold'
    }}>
      START CREATING
    </p>

    <h2 style={{
      fontFamily: 'Georgia, serif',
      color: '#632d42',
      fontSize: '40px',
      marginBottom: '20px'
    }}>
      Your celebration, your invitation.
    </h2>

    <p style={{
      color: '#806c72',
      marginBottom: '50px'
    }}>
      Choose a beautiful design and make it yours.
    </p>

    <div className="row g-4">

      {/* Wedding Card */}
      <div className="col-md-4">
        <div
          onClick={() => navigate('/create', {
            state: { eventType: 'Wedding' }
          })}
          style={{
            backgroundColor: '#fffaf6',
            padding: '50px 20px',
            border: '1px solid #ead5d0',
            borderRadius: '10px',
            cursor: 'pointer',
            height: '100%'
          }}
        >
          <div style={{ fontSize: '40px', color: 'brown' }}>
  <FaRibbon/>
</div>
          <h3 style={{
            fontFamily: 'Georgia, serif',
            color: '#792e49',
            marginTop: '25px'
          }}>
               
            Wedding
          </h3>
          <p>Celebrate your forever.</p>
          <span style={{ color: '#792e49', fontWeight: 'bold' }}>
            Create Invitation →
          </span>
        </div>
      </div>

      {/* Birthday Card */}
      <div className="col-md-4">
        <div
          onClick={() => navigate('/create', {
            state: { eventType: 'Birthday' }
          })}
          style={{
            backgroundColor: '#fffaf6',
            padding: '50px 20px',
            border: '1px solid #ead5d0',
            borderRadius: '10px',
            cursor: 'pointer',
            height: '100%'
          }}
        >
        <div style={{ fontSize: '40px', color: 'orange' }}>
  <FaCakeCandles/>
</div>
          <h3 style={{
            fontFamily: 'Georgia, serif',
            color: '#792e49',
            marginTop: '25px'
          }}>
            Birthday
          </h3>
          <p>Make another year special.</p>
          <span style={{ color: '#792e49', fontWeight: 'bold' }}>
            Create Invitation →
          </span>
        </div>
      </div>

      {/* Engagement Card */}
      <div className="col-md-4">
        <div
          onClick={() => navigate('/create', {
            state: { eventType: 'Engagement' }
          })}
          style={{
            backgroundColor: '#fffaf6',
            padding: '50px 20px',
            border: '1px solid #ead5d0',
            borderRadius: '10px',
            cursor: 'pointer',
            height: '100%'
          }}
        >
          <div style={{ fontSize: '40px', color: 'purple' }}>
  <FaHeart />
</div>
          <h3 style={{
            fontFamily: 'Georgia, serif',
            color: '#792e49',
            marginTop: '25px'
          }}>
            Engagement
          </h3>
          <p>Celebrate a beautiful beginning.</p>
          <span style={{ color: '#792e49', fontWeight: 'bold' }}>
            Create Invitation →
          </span>
        </div>
      </div>

    </div>
  </div>
</section>


      {/* Footer */}
     


    </div>
  )
}

export default Home

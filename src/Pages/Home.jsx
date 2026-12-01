
import React from 'react'
import {
  FaHeart,
  FaCakeCandles,
  FaRibbon,
  FaArrowRight
} from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  const occasions = [
    {
      title: 'Wedding',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
      icon: <FaHeart />,
      description: 'Create a beautiful wedding invitation'
    },
    {
      title: 'Birthday',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85',
      icon: <FaCakeCandles />,
      description: 'Celebrate your special day'
    },
    {
      title: 'Engagement',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
      icon: <FaRibbon />,
      description: 'Announce your beautiful beginning'
    }
  ]

  const navy = '#14243A'
  const champagne = '#F5E8CF'
  const gold = '#D6B879'
  const ivory = '#FFFDF8'

  return (
    <div style={{ backgroundColor: ivory, color: navy }}>

      
{/* HERO SECTION */}

<section
  className="container-fluid"
  style={{
    backgroundColor: '#14243A',
    padding: '65px 8%',
    overflow: 'hidden'
  }}
>
  <div className="row align-items-center g-5">

    {/* LEFT SIDE - TEXT */}

    <div className="col-lg-6 text-center text-lg-start">

      <p
        className="fw-bold mb-4"
        style={{color: '#D6B879',letterSpacing: '4px',fontSize: '12px'}}
      >
        THE ART OF INVITING
      </p>

      <h1
        className="mb-4"
        style={{  color: '#FFFDF8',fontFamily: 'Georgia, serif',fontSize: 'clamp(40px, 5vw, 65px)',lineHeight: '1.2',fontWeight: 'normal'}}>
        Moments Worth
        <br />
        <span style={{ color: '#D6B879', fontStyle: 'italic' }}>
          Celebrating.
        </span>
      </h1>

      <p
        className="mb-5"
        style={{
          color: '#E8DDC9',
          fontSize: '15px',
          lineHeight: '2',
          maxWidth: '470px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}
      >
        Every special occasion deserves a beautiful beginning.
        Create personalized digital invitations and make
        every celebration unforgettable.
      </p>

      <button
        className="btn rounded-0 px-4 py-3 fw-semibold"
        style={{
          backgroundColor: '#D6B879',
          color: '#14243A',
          border: 'none'
        }}
        onClick={() => navigate('/create')}
      >
        CREATE YOUR INVITATION →
      </button>

      <p
        className="mt-5 mb-0"
        style={{
          color: '#E8DDC9',
          fontSize: '11px',
          letterSpacing: '2px'
        }}
      >
        DESIGNED WITH LOVE · MADE FOR YOUR MOMENTS
      </p>

    </div>

    {/* RIGHT SIDE - IMAGE */}

    <div className="col-lg-6">

      <div
        style={{
          position: 'relative',
          padding: '0 18px 18px 0'
        }}
      >

        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85"
          alt="Elegant wedding celebration"
          className="img-fluid w-100"
          style={{
            height: '470px',
            objectFit: 'cover',
            display: 'block',
            position: 'relative',
            zIndex: 1
          }}
        />

        <div
          style={{
            position: 'absolute',
            bottom: '0',
            right: '0',
            width: '75%',
            height: '80%',
            border: '2px solid #D6B879',
            pointerEvents: 'none'
          }}
        />

      </div>

    </div>

  </div>
</section>


      {/* OCCASIONS SECTION - UNCHANGED */}

      <section
        className="container-fluid py-5"
        id="templates"
        style={{
          paddingLeft: '7%',
          paddingRight: '7%',
          backgroundColor: ivory
        }}
      >

        <div className="text-center mb-5">

          <p
            className="fw-bold"
            style={{
              color: '#B89A69',
              letterSpacing: '3px',
              fontSize: '13px'
            }}
          >
            MAKE IT MEMORABLE
          </p>

          <h2
            className="display-5 fw-bold"
            style={{
              color: navy,
              fontFamily: 'Georgia, serif'
            }}
          >
            Choose Your Occasion
          </h2>

          <p className="text-secondary">
            Find the perfect invitation for every special moment.
          </p>

        </div>

        <div className="row g-4">

          {occasions.map((occasion, index) => (

            <div className="col-lg-4 col-md-6" key={index}>

              <div
                className="d-flex align-items-end shadow"
                onClick={() =>
                  navigate('/create', {
                    state: { eventType: occasion.title }
                  })
                }
                style={{
                  minHeight: '380px',
                  padding: '30px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  backgroundImage: `
                    linear-gradient(
                      rgba(20,36,58,0.35),
                      rgba(20,36,58,0.85)
                    ),
                    url('${occasion.image}')
                  `,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transition: '0.3s'
                }}
              >

                <div style={{ color: ivory }}>

                  <div
                    className="mb-3"
                    style={{
                      color: gold,
                      fontSize: '30px'
                    }}
                  >
                    {occasion.icon}
                  </div>

                  <h3
                    className="fw-bold"
                    style={{
                      color: champagne,
                      fontFamily: 'Georgia, serif'
                    }}
                  >
                    {occasion.title}
                  </h3>

                  <p>{occasion.description}</p>

                  <button
                    className="btn fw-semibold rounded-1"
                    style={{
                      backgroundColor: champagne,
                      color: navy,
                      border: 'none'
                    }}
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate('/create', {
                        state: { eventType: occasion.title }
                      })
                    }}
                  >
                    Create Invitation →
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ABOUT SECTION - SPLIT LAYOUT */}

      <section
        id="about"
        className="container-fluid"
        style={{
          padding: '100px 8%',
          backgroundColor: '#EEE5D6'
        }}
      >

        <div className="row align-items-center g-5">

          <div className="col-lg-6">

            <div
              style={{
                position: 'relative',
                padding: '0 25px 25px 0'
              }}
            >

              <img
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85"
                alt="Elegant wedding celebration"
                className="img-fluid w-100"
                style={{
                  height: '460px',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />

              <div
                style={{
                  position: 'absolute',
                  bottom: '0',
                  right: '0',
                  width: '75%',
                  height: '85%',
                  border: `2px solid ${gold}`,
                  zIndex: 0,
                  pointerEvents: 'none'
                }}
              />

            </div>

          </div>

          <div className="col-lg-6 ps-lg-5">

            <p
              className="fw-bold mb-4"
              style={{
                color: '#A78A5B',
                letterSpacing: '4px',
                fontSize: '12px'
              }}
            >
              YOUR MOMENTS, YOUR STYLE
            </p>

            <h2
              className="mb-4"
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: 'clamp(34px, 4vw, 49px)',
                lineHeight: '1.3',
                color: navy
              }}
            >
              More Than An
              <br />
              <span style={{ fontStyle: 'italic' }}>
                Invitation.
              </span>
            </h2>

            <div
              style={{
                width: '65px',
                height: '2px',
                backgroundColor: gold,
                marginBottom: '28px'
              }}
            />

            <p
              className="text-secondary mb-4"
              style={{
                lineHeight: '2',
                fontSize: '15px'
              }}
            >
              At INVITELY, we believe every celebration begins
              with a thoughtful invitation. Whether it is a wedding,
              birthday or engagement, your special moments deserve
              a design of their own.
            </p>

            <p
              className="text-secondary mb-5"
              style={{
                lineHeight: '2',
                fontSize: '15px'
              }}
            >
              Create your invitation, personalize every detail
              and share your happiness with the people who matter most.
            </p>

            <button
              className="btn rounded-0 px-4 py-3 fw-semibold"
              style={{
                backgroundColor: navy,
                color: ivory,
                border: `1px solid ${navy}`
              }}
              onClick={() => navigate('/create')}
            >
              START CREATING <FaArrowRight className="ms-2" />
            </button>

          </div>

        </div>

      </section>

      {/* WHY INVITELY SECTION - MINIMAL LAYOUT */}

      <section
        className="container-fluid"
        style={{
          padding: '100px 8%',
          backgroundColor: ivory
        }}
      >

        <div className="text-center mb-5">

          <p
            className="fw-bold mb-3"
            style={{
              color: '#A78A5B',
              letterSpacing: '4px',
              fontSize: '12px'
            }}
          >
            THE INVITELY EXPERIENCE
          </p>

          <h2
            style={{
              color: navy,
              fontFamily: 'Georgia, serif',
              fontSize: 'clamp(32px, 4vw, 46px)'
            }}
          >
            A Little More Special
          </h2>

          <p
            className="text-secondary mt-3"
            style={{ fontSize: '15px' }}
          >
            Thoughtfully created for your most meaningful occasions.
          </p>

        </div>

        <div className="row g-5 mt-4">

          <div className="col-lg-4 text-center">

            <FaHeart
              style={{
                color: '#B89A69',
                fontSize: '32px',
                marginBottom: '25px'
              }}
            />

            <h4
              className="mb-3"
              style={{
                color: navy,
                fontFamily: 'Georgia, serif'
              }}
            >
              Beautiful Designs
            </h4>

            <p
              className="text-secondary mx-auto"
              style={{
                lineHeight: '1.9',
                maxWidth: '290px',
                fontSize: '14px'
              }}
            >
              Discover elegant invitation styles for every special occasion.
            </p>

          </div>

          <div className="col-lg-4 text-center">

            <FaRibbon
              style={{
                color: '#B89A69',
                fontSize: '32px',
                marginBottom: '25px'
              }}
            />

            <h4
              className="mb-3"
              style={{
                color: navy,
                fontFamily: 'Georgia, serif'
              }}
            >
              Easy Customization
            </h4>

            <p
              className="text-secondary mx-auto"
              style={{
                lineHeight: '1.9',
                maxWidth: '290px',
                fontSize: '14px'
              }}
            >
              Add your own event details and make every invitation yours.
            </p>

          </div>

          <div className="col-lg-4 text-center">

            <FaCakeCandles
              style={{
                color: '#B89A69',
                fontSize: '32px',
                marginBottom: '25px'
              }}
            />

            <h4
              className="mb-3"
              style={{
                color: navy,
                fontFamily: 'Georgia, serif'
              }}
            >
              Share Your Joy
            </h4>

            <p
              className="text-secondary mx-auto"
              style={{
                lineHeight: '1.9',
                maxWidth: '290px',
                fontSize: '14px'
              }}
            >
              Share your invitations and celebrate together with loved ones.
            </p>

          </div>

        </div>

      </section>

    </div>
  )
}

export default Home

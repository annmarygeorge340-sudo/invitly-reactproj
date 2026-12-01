
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from '../Components/Navbar'
import { useNavigate } from 'react-router-dom'

function MyInvitations() {
    const navigate = useNavigate()
  const [invitations, setInvitations] = useState([])
  const [loading, setLoading] = useState(true)

  // Get all saved invitations
  const getInvitations = async () => {
    try {
      const response = await axios.get(
        'http://localhost:3000/invitations'
      )

      setInvitations(response.data)
    } catch (error) {
      console.log(error)
      alert('Unable to load invitations. Check JSON Server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getInvitations()
  }, [])

  // Delete an invitation
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this invitation?'
    )

    if (confirmDelete) {
      try {
        await axios.delete(
          `http://localhost:3000/invitations/${id}`
        )

        setInvitations(
          invitations.filter((item) => item.id !== id)
        )

        alert('Invitation deleted successfully!')
      } catch (error) {
        console.log(error)
        alert('Unable to delete invitation.')
      }
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#faf6f2',
        color: '#4b2635',
        padding: '50px 0'
      }}
    >
      <div className="container">

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <h1
            style={{
              color: '#762d49',
              fontWeight: '700',
              fontSize: '36px'
            }}
          >
            My Invitations ❤️
          </h1>
          

          <p style={{ color: '#755d65' }}>
            All your beautiful invitations in one place
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <h4 style={{ textAlign: 'center' }}>
            Loading invitations...
          </h4>
        ) : invitations.length === 0 ? (
          <div
  style={{
    textAlign: 'center',
    backgroundColor: 'white',
    padding: '60px 20px',
    borderRadius: '18px',
    border: '1px solid #ead5dc',
    boxShadow: '0 5px 18px rgba(80,30,50,0.06)'
  }}
>
  <div style={{ fontSize: '65px', marginBottom: '15px' }}>
    💌
  </div>

  <h3 style={{ color: '#762d49', fontWeight: '700' }}>
    No Invitations Yet!
  </h3>

  <p style={{ color: '#755d65', marginBottom: '25px' }}>
    You haven't created any invitations yet.
    Start creating your first beautiful invitation!
  </p>

  <button
    onClick={() => navigate('/create')}
    style={{
      backgroundColor: '#762d49',
      color: 'white',
      padding: '12px 28px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer'
    }}
  >
    + Create Invitation
  </button>
</div>
        ) : (

          <div className="row g-4">

            {invitations.map((item) => (

              <div className="col-md-6 col-lg-4" key={item.id}>

                <div
                  style={{
                    height: '100%',
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid #ead5dc',
                    boxShadow: '0 5px 18px rgba(80,30,50,0.08)'
                  }}
                >

                  {/* Invitation Header */}
                  <div
                    style={{
                      textAlign: 'center',
                      padding: '30px 15px',
                      backgroundColor: '#f5dce4'
                    }}
                  >
                    <span
                      style={{
                        letterSpacing: '4px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color: '#762d49'
                      }}
                    >
                      INVITELY
                    </span>

                    <h2
                      style={{
                        fontSize: '25px',
                        marginTop: '20px',
                        color: '#762d49'
                      }}
                    >
                      {item.eventTitle}
                    </h2>

                    <p
                      style={{
                        color: '#755d65',
                        textTransform: 'capitalize',
                        marginBottom: '0'
                      }}
                    >
                      {item.eventType}
                    </p>
                  </div>

                  {/* Invitation Details */}
                  <div style={{ padding: '22px' }}>

                    <h5
                      style={{
                        color: '#762d49',
                        marginBottom: '18px'
                      }}
                    >
                      Hosted by {item.hostName}
                    </h5>

                    <p>
                      <strong>Date:</strong> {item.eventDate}
                    </p>

                    <p>
                      <strong>Time:</strong> {item.eventTime}
                    </p>

                    <p>
                      <strong>Venue:</strong> {item.venue}
                    </p>

                    <p>{item.message}</p>

                    <span
                      style={{
                        backgroundColor: '#f8eaf0',
                        color: '#762d49',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        display: 'inline-block',
                        fontSize: '13px',
                        fontWeight: '600'
                      }}
                    >
                      Design: {item.selectedDesign}
                    </span>

{/* Edit and Delete Buttons */}
<div className="d-flex gap-2 mt-4">

 <button
  onClick={() => navigate(`/edit/${item.id}`)}
  style={{
    backgroundColor: '#792e49',
    color: '#ffffff',
    border: 'none',
    padding: '9px 22px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    marginRight: '10px',
    transition: '0.3s'
  }}
>
  ✏️ Edit
</button>

  <button
    onClick={() => handleDelete(item.id)}
    style={{
      flex: 1,
      padding: '10px',
      backgroundColor: '#762d49',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer'
    }}
  >
    🗑 Delete
  </button>

</div>


                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </div>
  )
}

export default MyInvitations

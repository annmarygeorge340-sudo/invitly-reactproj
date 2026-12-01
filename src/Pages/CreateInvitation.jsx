
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate, useLocation } from 'react-router-dom'

function CreateInvitation() {

  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()

  const editId = id

  const [currentStep, setCurrentStep] = useState(1)
  const [isSaving, setIsSaving] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  // Event information
  const [eventType, setEventType] = useState(
    location.state?.eventType || ''
  )
  const [eventTitle, setEventTitle] = useState('')

  // Event details
  const [hostName, setHostName] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [eventTime, setEventTime] = useState('')
  const [venue, setVenue] = useState('')
  const [message, setMessage] = useState('')

  // Selected design
  const [selectedDesign, setSelectedDesign] = useState('')

  // Theme colours
  const navy = '#14243A'
  const champagne = '#F5E8CF'
  const gold = '#D6B879'
  const ivory = '#FFFDF8'
  const grey = '#68717D'

  // Load existing invitation when editing
  useEffect(() => {

    const getInvitation = async () => {

      if (editId) {
        try {

          const response = await axios.get(
            `https://invitly-server.onrender.com/invitations/${editId}`
          )

          const data = response.data

          setEventType(data.eventType || '')
          setEventTitle(data.eventTitle || '')
          setHostName(data.hostName || '')
          setEventDate(data.eventDate || '')
          setEventTime(data.eventTime || '')
          setVenue(data.venue || '')
          setMessage(data.message || '')
          setSelectedDesign(data.selectedDesign || '')

        } catch (error) {
          console.log(error)
          alert('Unable to load invitation details.')
        }
      }

    }

    getInvitation()

  }, [editId])

  // Event options
  const events = [
    { name: 'Birthday', icon: '🎂' },
    { name: 'Wedding', icon: '💍' },
    { name: 'Engagement', icon: '💕' },
    { name: 'Anniversary', icon: '🌹' },
    { name: 'Graduation', icon: '🎓' },
    { name: 'Baby Shower', icon: '🍼' }
  ]

  // Invitation themes
  const designs = [
    {
      name: 'Classic',
      type: 'Static',
      icon: '🤍',
      description: 'Simple and timeless',
      background: '#FFFDF8',
      color: '#14243A',
      border: '8px double #B89A69',
      accent: '#B89A69',
      subtitle: '#526074',
      font: 'Georgia, serif',
      decoration: '✦'
    },
    {
      name: 'Floral',
      type: 'Static',
      icon: '🌸',
      description: 'Soft botanical elegance',
      background: '#F8F1E8',
      color: '#53634D',
      border: '2px solid #C7B99B',
      accent: '#B68A82',
      subtitle: '#68745F',
      font: 'Georgia, serif',
      decoration: '❀'
    },
    {
      name: 'Romantic',
      type: 'Animated',
      icon: '💕',
      description: 'A soft romantic style',
      background: 'linear-gradient(145deg, #FFF5F5, #F4DDE4)',
      color: '#793D56',
      border: '7px solid #E5B8C5',
      accent: '#B76F88',
      subtitle: '#875D6D',
      font: 'Georgia, serif',
      decoration: '♡'
    },
    {
      name: 'Celebration',
      type: 'Animated',
      icon: '🎉',
      description: 'Bold and festive',
      background: '#14243A',
      color: '#F5E8CF',
      border: '7px solid #D6B879',
      accent: '#D6B879',
      subtitle: '#E5D6B9',
      font: 'Georgia, serif',
      decoration: '✧'
    }
  ]

  const selectedEvent = events.find(
    (event) => event.name === eventType
  )

  const selectedDesignData = designs.find(
    (design) => design.name === selectedDesign
  )

  // Format date
  const formattedDate = eventDate
    ? new Date(eventDate + 'T00:00:00').toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    : ''

  // Format time
  const formattedTime = eventTime
    ? new Date('2000-01-01T' + eventTime).toLocaleTimeString('en-IN', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      })
    : ''

  // Save or update invitation
  const handleSaveInvitation = async () => {

    if (isSaving || isSaved) {
      return
    }

    try {

      setIsSaving(true)
      setSaveMessage('')

      const invitationData = {
        eventType,
        eventTitle,
        hostName,
        eventDate,
        eventTime,
        venue,
        message,
        selectedDesign
      }

      if (editId) {

        await axios.put(
          `https://invitly-server.onrender.com/invitations/${editId}`,
          invitationData
        )

        alert('Invitation updated successfully! ❤️')
        navigate('/my-invitations')

      } else {

        await axios.post(
          'https://invitly-server.onrender.com/invitations',
          invitationData
        )

        setSaveMessage('Invitation saved successfully! ❤️')
        setIsSaved(true)

      }

    } catch (error) {

      console.log(error)
      setSaveMessage('Something went wrong. Please check JSON Server.')

    } finally {
      setIsSaving(false)
    }

  }

  // Common button style
  const primaryButton = {
    backgroundColor: navy,
    color: ivory,
    border: 'none',
    borderRadius: '6px',
    padding: '11px 24px',
    fontWeight: '600',
    transition: '0.3s'
  }

  const secondaryButton = {
    backgroundColor: champagne,
    color: navy,
    border: '1px solid #E5D6B9',
    borderRadius: '6px',
    padding: '11px 24px',
    fontWeight: '600',
    transition: '0.3s'
  }

  return (

    <>

      {/* ANIMATION STYLES */}

      <style>
        {`
          @keyframes invitelyFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-10px);
            }
          }

          @keyframes invitelyGlow {
            0%, 100% {
              opacity: 1;
              transform: scale(1);
            }
            50% {
              opacity: 0.7;
              transform: scale(1.12);
            }
          }

          .invitely-animated-icon {
            animation: invitelyFloat 3s ease-in-out infinite;
          }

          .invitely-animated-decoration {
            animation: invitelyGlow 2.5s ease-in-out infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .invitely-animated-icon,
            .invitely-animated-decoration {
              animation: none;
            }
          }
        `}
      </style>

      <div
        className="container-fluid"
        style={{
          minHeight: '100vh',
          backgroundColor: ivory,
          color: navy,
          paddingBottom: '70px'
        }}
      >

        <div className="container py-5">

          {/* PAGE HEADING */}

          <div className="text-center mb-5">

            <p
              className="mb-2"
              style={{
                color: '#B89A69',
                letterSpacing: '4px',
                fontSize: '12px',
                fontWeight: '600'
              }}
            >
              CREATE SOMETHING SPECIAL
            </p>

            <h1
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '40px',
                color: navy,
                fontWeight: '500'
              }}
            >
              {editId ? 'Edit Your Invitation' : 'Create Your Invitation'}
            </h1>

            <p style={{ color: grey }}>
              Let's make your special occasion memorable.
            </p>

            <div
              className="mx-auto mt-3"
              style={{
                width: '55px',
                height: '2px',
                backgroundColor: gold
              }}
            />

          </div>

          {/* STEP INDICATOR */}

          <div className="row justify-content-center text-center mb-5 g-3">

            {['Event', 'Details', 'Design', 'Preview'].map((step, index) => {

              const stepNumber = index + 1
              const active = currentStep >= stepNumber

              return (
                <div className="col-3 col-md-2" key={step}>

                  <div
                    className="mx-auto d-flex align-items-center justify-content-center"
                    style={{
                      width: '43px',
                      height: '43px',
                      borderRadius: '50%',
                      backgroundColor: active ? navy : '#EAE6DE',
                      color: active ? ivory : grey,
                      fontWeight: '600',
                      border: active ? `2px solid ${gold}` : 'none'
                    }}
                  >
                    {stepNumber}
                  </div>

                  <p
                    className="mt-2 mb-0"
                    style={{
                      color: active ? navy : grey,
                      fontSize: '13px',
                      fontWeight: '600'
                    }}
                  >
                    {step}
                  </p>

                </div>
              )
            })}

          </div>

          {/* MAIN FORM */}

          <div
            className="mx-auto p-3 p-md-5"
            style={{
              maxWidth: '950px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #EAE5DA',
              borderRadius: '6px',
              boxShadow: '0 5px 22px rgba(20,36,58,0.05)'
            }}
          >

            {/* STEP 1: EVENT */}

            {currentStep === 1 && (
              <>

                <h3 style={{ fontFamily: 'Georgia, serif', color: navy }}>
                  What is your occasion?
                </h3>

                <p style={{ color: grey }}>
                  Select the event for your invitation.
                </p>

                <div className="row g-3 mt-3">

                  {events.map((event) => (

                    <div className="col-md-4 col-6" key={event.name}>

                      <div
                        className="h-100 text-center p-3"
                        onClick={() => setEventType(event.name)}
                        style={{
                          border: eventType === event.name
                            ? `2px solid ${gold}`
                            : '1px solid #EAE5DA',
                          backgroundColor: eventType === event.name
                            ? '#F8F3E8'
                            : ivory,
                          borderRadius: '5px',
                          cursor: 'pointer'
                        }}
                      >

                        <div style={{ fontSize: '32px' }}>
                          {event.icon}
                        </div>

                        <h6
                          className="mt-2 mb-0"
                          style={{ color: navy }}
                        >
                          {event.name}
                        </h6>

                      </div>

                    </div>

                  ))}

                </div>

                <div className="mt-4">

                  <label className="form-label fw-semibold">
                    Invitation Title
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Example: Our Wedding Day"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    style={{ padding: '12px', borderColor: '#DED6C7' }}
                  />

                </div>

                <div className="text-end mt-4">

                  <button
                    style={{
                      ...primaryButton,
                      opacity: !eventType || !eventTitle.trim() ? 0.5 : 1
                    }}
                    disabled={!eventType || !eventTitle.trim()}
                    onClick={() => setCurrentStep(2)}
                  >
                    Continue →
                  </button>

                </div>

              </>
            )}

            {/* STEP 2: EVENT DETAILS */}

            {currentStep === 2 && (
              <>

                <h3 style={{ fontFamily: 'Georgia, serif', color: navy }}>
                  Event Details
                </h3>

                <p style={{ color: grey }}>
                  Enter the details of your special occasion.
                </p>

                <div className="mt-4">

                  <label className="form-label fw-semibold">
                    Host Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter host name"
                    value={hostName}
                    onChange={(e) => setHostName(e.target.value)}
                    style={{ padding: '12px', borderColor: '#DED6C7' }}
                  />

                </div>

                <div className="row mt-3">

                  <div className="col-md-6 mb-3">

                    <label className="form-label fw-semibold">
                      Event Date
                    </label>

                    <input
                      type="date"
                      className="form-control"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      style={{ padding: '12px', borderColor: '#DED6C7' }}
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label className="form-label fw-semibold">
                      Event Time
                    </label>

                    <input
                      type="time"
                      className="form-control"
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      style={{ padding: '12px', borderColor: '#DED6C7' }}
                    />

                  </div>

                </div>

                <div className="mb-3">

                  <label className="form-label fw-semibold">
                    Venue
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter event location"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    style={{ padding: '12px', borderColor: '#DED6C7' }}
                  />

                </div>

                <div className="mb-3">

                  <label className="form-label fw-semibold">
                    Invitation Message
                  </label>

                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Write a beautiful invitation message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{ borderColor: '#DED6C7' }}
                  />

                </div>

                <div className="d-flex justify-content-between mt-4">

                  <button
                    style={secondaryButton}
                    onClick={() => setCurrentStep(1)}
                  >
                    ← Back
                  </button>

                  <button
                    style={{
                      ...primaryButton,
                      opacity:
                        !hostName.trim() ||
                        !eventDate ||
                        !eventTime ||
                        !venue.trim() ||
                        !message.trim()
                          ? 0.5
                          : 1
                    }}
                    disabled={
                      !hostName.trim() ||
                      !eventDate ||
                      !eventTime ||
                      !venue.trim() ||
                      !message.trim()
                    }
                    onClick={() => setCurrentStep(3)}
                  >
                    Continue →
                  </button>

                </div>

              </>
            )}

            {/* STEP 3: DESIGN SELECTION */}

            {currentStep === 3 && (
              <>

                <h3 style={{ fontFamily: 'Georgia, serif', color: navy }}>
                  Choose Your Invitation Design
                </h3>

                <p style={{ color: grey }}>
                  Each design has its own colours and style.
                </p>

                <div className="row g-4 mt-2">

                  {designs.map((design) => (

                    <div className="col-md-6" key={design.name}>

                      <div
                        className="h-100 p-3"
                        onClick={() => setSelectedDesign(design.name)}
                        style={{
                          border: selectedDesign === design.name
                            ? `2px solid ${gold}`
                            : '1px solid #EAE5DA',
                          backgroundColor: selectedDesign === design.name
                            ? '#FAF7F0'
                            : '#FFFFFF',
                          borderRadius: '5px',
                          cursor: 'pointer'
                        }}
                      >

                        {/* SMALL DESIGN SAMPLE */}

                        <div
                          className="text-center d-flex flex-column align-items-center justify-content-center"
                          style={{
                            minHeight: '190px',
                            padding: '20px',
                            background: design.background,
                            color: design.color,
                            border: design.border,
                            fontFamily: design.font
                          }}
                        >

                          <p
                            className="mb-2"
                            style={{
                              color: design.accent,
                              letterSpacing: '4px',
                              fontSize: '11px'
                            }}
                          >
                            INVITELY
                          </p>

                          <div
                            className={
                              design.type === 'Animated'
                                ? 'invitely-animated-icon'
                                : ''
                            }
                            style={{ fontSize: '32px' }}
                          >
                            {design.icon}
                          </div>

                          <h4 className="mt-2 mb-1">
                            {eventTitle || 'Your Invitation'}
                          </h4>

                          <p
                            className="mb-0"
                            style={{
                              color: design.subtitle,
                              fontSize: '13px'
                            }}
                          >
                            You are invited!
                          </p>

                          <div
                            className={
                              design.type === 'Animated'
                                ? 'invitely-animated-decoration mt-2'
                                : 'mt-2'
                            }
                            style={{ color: design.accent }}
                          >
                            {design.decoration}
                          </div>

                        </div>

                        <div className="d-flex justify-content-between align-items-center mt-3">

                          <div>

                            <h5
                              className="mb-1"
                              style={{ color: navy }}
                            >
                              {design.name}
                            </h5>

                            <p
                              className="mb-0"
                              style={{ color: grey, fontSize: '13px' }}
                            >
                              {design.description}
                            </p>

                          </div>

                          <span
                            className="badge"
                            style={{
                              backgroundColor: design.type === 'Animated'
                                ? '#F3DDE5'
                                : champagne,
                              color: design.type === 'Animated'
                                ? '#793D56'
                                : navy,
                              fontWeight: '500'
                            }}
                          >
                            {design.type}
                          </span>

                        </div>

                        {selectedDesign === design.name && (

                          <p
                            className="mt-3 mb-0 fw-semibold"
                            style={{ color: '#168C87', fontSize: '13px' }}
                          >
                            ✓ Selected
                          </p>

                        )}

                      </div>

                    </div>

                  ))}

                </div>

                <div className="d-flex justify-content-between mt-4">

                  <button
                    style={secondaryButton}
                    onClick={() => setCurrentStep(2)}
                  >
                    ← Back
                  </button>

                  <button
                    style={{
                      ...primaryButton,
                      opacity: !selectedDesign ? 0.5 : 1
                    }}
                    disabled={!selectedDesign}
                    onClick={() => setCurrentStep(4)}
                  >
                    Continue →
                  </button>

                </div>

              </>
            )}

            {/* STEP 4: INVITATION PREVIEW */}

            {currentStep === 4 && (
              <>

                <div className="text-center">

                  <h3 style={{ fontFamily: 'Georgia, serif', color: navy }}>
                    Your Invitation Preview
                  </h3>

                  <p style={{ color: grey }}>
                    Review your invitation before saving.
                  </p>

                </div>

                {selectedDesignData && (

                  <div
                    className="mx-auto my-4 d-flex flex-column align-items-center justify-content-center text-center"
                    style={{
                      width: '100%',
                      maxWidth: '600px',
                      minHeight: '620px',
                      padding: '45px 25px',
                      background: selectedDesignData.background,
                      color: selectedDesignData.color,
                      border: selectedDesignData.border,
                      borderRadius: '4px',
                      boxShadow: '0 8px 25px rgba(20,36,58,0.10)',
                      fontFamily: selectedDesignData.font
                    }}
                  >

                    <p
                      style={{
                        letterSpacing: '5px',
                        fontSize: '12px',
                        fontWeight: '600',
                        color: selectedDesignData.accent
                      }}
                    >
                      INVITELY
                    </p>

                    <div
                      className={
                        selectedDesignData.type === 'Animated'
                          ? 'invitely-animated-icon'
                          : ''
                      }
                      style={{
                        fontSize: '55px',
                        margin: '15px 0',
                        color: selectedDesignData.accent
                      }}
                    >
                      {selectedDesignData.icon}
                    </div>

                    <h2
                      style={{
                        fontSize: '38px',
                        fontWeight: '500',
                        overflowWrap: 'anywhere'
                      }}
                    >
                      {eventTitle}
                    </h2>

                    <p
                      style={{
                        fontSize: '18px',
                        color: selectedDesignData.subtitle
                      }}
                    >
                      You are invited to celebrate
                    </p>

                    <div
                      className="my-3"
                      style={{
                        width: '90px',
                        height: '1px',
                        backgroundColor: selectedDesignData.accent
                      }}
                    />

                    <p
                      style={{
                        fontSize: '16px',
                        lineHeight: '1.8',
                        maxWidth: '420px',
                        whiteSpace: 'pre-wrap',
                        overflowWrap: 'anywhere',
                        color: selectedDesignData.subtitle
                      }}
                    >
                      {message}
                    </p>

                    <div
                      className="my-3"
                      style={{
                        fontSize: '15px',
                        lineHeight: '2',
                        color: selectedDesignData.color
                      }}
                    >

                      <p className="mb-1">📅 {formattedDate}</p>
                      <p className="mb-1">🕒 {formattedTime}</p>
                      <p className="mb-1">📍 {venue}</p>

                    </div>

                    <div
                      className="my-3"
                      style={{
                        width: '90px',
                        height: '1px',
                        backgroundColor: selectedDesignData.accent
                      }}
                    />

                    <p
                      className="mb-1"
                      style={{ color: selectedDesignData.subtitle }}
                    >
                      With love and best wishes,
                    </p>

                    <h4
                      style={{
                        fontSize: '24px',
                        fontWeight: '600'
                      }}
                    >
                      {hostName}
                    </h4>

                    <p
                      className="mt-4 mb-0"
                      style={{
                        fontSize: '12px',
                        letterSpacing: '3px',
                        color: selectedDesignData.accent
                      }}
                    >
                      {eventType.toUpperCase()} CELEBRATION
                    </p>

                    <div
                      className={
                        selectedDesignData.type === 'Animated'
                          ? 'invitely-animated-decoration mt-3'
                          : 'mt-3'
                      }
                      style={{
                        color: selectedDesignData.accent,
                        fontSize: '22px'
                      }}
                    >
                      {selectedDesignData.decoration}
                    </div>

                  </div>

                )}

                <div className="text-center mt-3">

                  <p style={{ color: grey }}>
                    Selected Design: <strong style={{ color: navy }}>
                      {selectedDesign}
                    </strong>
                  </p>

                  <p style={{ color: grey }}>
                    Design Type: <strong style={{ color: navy }}>
                      {selectedDesignData?.type}
                    </strong>
                  </p>

                </div>

                <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-3">

                  <button
                    style={secondaryButton}
                    onClick={() => setCurrentStep(3)}
                  >
                    ← Back to Design
                  </button>

                  <div className="d-flex flex-wrap gap-2">

                    <button
                      style={{
                        ...primaryButton,
                        opacity: isSaving || isSaved ? 0.6 : 1
                      }}
                      onClick={handleSaveInvitation}
                      disabled={isSaving || isSaved}
                    >
                      {isSaving
                        ? 'Saving...'
                        : isSaved
                          ? '❤️ Invitation Saved'
                          : editId
                            ? 'Update Invitation'
                            : 'Save Invitation'}
                    </button>

                    <button
                      style={secondaryButton}
                      onClick={() => window.print()}
                    >
                      🖨 Print
                    </button>

                  </div>

                </div>

                {saveMessage && (

                  <p
                    className="text-center mt-3 fw-semibold"
                    style={{ color: '#168C87' }}
                  >
                    {saveMessage}
                  </p>

                )}

              </>
            )}

          </div>

        </div>

      </div>

    </>

  )
}

export default CreateInvitation

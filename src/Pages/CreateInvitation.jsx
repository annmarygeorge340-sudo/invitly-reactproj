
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

  // Load existing invitation when editing
  useEffect(() => {

    const getInvitation = async () => {

      if (editId) {
        try {

          const response = await axios.get(
            `http://localhost:3000/invitations/${editId}`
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

  // Design options
  const designs = [
    {
      name: 'Classic',
      type: 'Static',
      icon: '🤍',
      description: 'Simple and elegant',
      className: 'classic-design'
    },
    {
      name: 'Floral',
      type: 'Static',
      icon: '🌸',
      description: 'Beautiful floral style',
      className: 'floral-design'
    },
    {
      name: 'Romantic',
      type: 'Animated',
      icon: '💕',
      description: 'Soft romantic style',
      className: 'romantic-design'
    },
    {
      name: 'Celebration',
      type: 'Animated',
      icon: '🎉',
      description: 'Fun and colourful',
      className: 'celebration-design'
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

  // SAVE OR UPDATE INVITATION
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

        // Update existing invitation
        await axios.put(
          `http://localhost:3000/invitations/${editId}`,
          invitationData
        )

        alert('Invitation updated successfully! ❤️')

        // Return to My Invitations
        navigate('/my-invitations')

      } else {

        // Save new invitation
        await axios.post(
          'http://localhost:3000/invitations',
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

  return (

    <div className="create-invitation">

      <style>{`
        .create-invitation {
          background: #fffaf6;
          min-height: 100vh;
          padding-bottom: 60px;
          color: #633b49;
        }

        .small-heading {
          letter-spacing: 4px;
          font-size: 13px;
          font-weight: 600;
          color: #916d75;
        }

        .create-invitation h1 {
          font-family: Georgia, serif;
          font-size: 42px;
          color: #633b49;
        }

        .step-indicator {
          display: flex;
          justify-content: center;
          gap: 55px;
          flex-wrap: wrap;
        }

        .step {
          text-align: center;
          color: #a58b91;
        }

        .step span {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background: #eadde0;
          color: #633b49;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: auto;
          font-weight: bold;
        }

        .step.active span {
          background: #792e49;
          color: white;
        }

        .step p {
          margin-top: 5px;
          font-weight: 600;
        }

        .invitation-form {
          max-width: 950px;
          margin: auto;
          padding: 45px;
          background: white;
          border: 1px solid #f0dfe2;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(90, 40, 60, 0.06);
        }

        .invitation-form h3 {
          font-family: Georgia, serif;
          color: #633b49;
        }

        .invitation-form .form-control {
          padding: 12px;
          border-color: #ead9dd;
        }

        .event-card {
          border: 1px solid #ead9dd;
          padding: 25px 10px;
          text-align: center;
          border-radius: 12px;
          cursor: pointer;
          transition: 0.3s;
        }

        .event-card:hover,
        .event-card.selected {
          border-color: #792e49;
          background: #fff1f4;
        }

        .event-card span {
          font-size: 35px;
        }

        .event-card h5 {
          margin-top: 10px;
          color: #633b49;
        }

        .create-next-btn {
          background: #792e49;
          color: white;
          border: none;
          padding: 12px 25px;
          border-radius: 6px;
          cursor: pointer;
        }

        .create-next-btn:hover {
          background: #592137;
        }

        .create-next-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .design-card {
          border: 2px solid #eadde0;
          border-radius: 12px;
          padding: 15px;
          cursor: pointer;
          transition: 0.3s;
        }

        .design-card:hover,
        .design-card.selected {
          border-color: #792e49;
          background: #fff9fa;
        }

        .design-preview {
          min-height: 190px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 20px;
          border-radius: 8px;
        }

        .design-preview span {
          font-size: 35px;
        }

        .design-preview h4 {
          font-family: Georgia, serif;
          margin-top: 12px;
        }

        .classic-design {
          background: #f8f1e8;
          color: #674653;
          border: 2px solid #d7bcae;
        }

        .floral-design {
          background: #fcecf1;
          color: #793d56;
          border: 2px solid #e7b9c8;
        }

        .romantic-design {
          background: #f8e5eb;
          color: #79314d;
          border: 2px solid #e5a9bd;
        }

        .celebration-design {
          background: #fff0d9;
          color: #8b4b3b;
          border: 2px solid #e7c48c;
        }

        .design-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 15px;
        }

        .design-info h5 {
          margin-bottom: 3px;
        }

        .design-info p {
          margin: 0;
          color: #8b747b;
        }

        .design-type {
          background: #f6e8ec;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
        }

        .selected-text {
          color: #792e49;
          font-weight: bold;
          margin-top: 12px;
        }

        .invitation-preview {
          max-width: 600px;
          min-height: 620px;
          margin: 30px auto;
          padding: 55px 35px;
          border-radius: 12px;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 35px rgba(70, 30, 45, 0.15);
        }

        .invitation-preview.classic-design {
          background: #f8f1e8;
          border: 9px double #b69a83;
          color: #674653;
        }

        .invitation-preview.floral-design {
          background: #fff0f4;
          border: 8px solid #e9c2ce;
          color: #793d56;
        }

        .invitation-preview.romantic-design {
          background: linear-gradient(135deg, #fff0f5, #f6dce6);
          border: 7px solid #d99ab0;
          color: #79314d;
        }

        .invitation-preview.celebration-design {
          background: linear-gradient(135deg, #fff2dc, #ffe1bd);
          border: 7px dashed #d8a76e;
          color: #8b4b3b;
        }

        .preview-top {
          letter-spacing: 5px;
          font-size: 12px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .preview-icon {
          font-size: 65px;
          margin-bottom: 15px;
        }

        .preview-title {
          font-family: Georgia, serif;
          font-size: 38px;
          margin-bottom: 15px;
          overflow-wrap: anywhere;
        }

        .preview-subtitle {
          font-family: Georgia, serif;
          font-size: 22px;
          margin-bottom: 20px;
        }

        .preview-divider {
          width: 100px;
          height: 2px;
          background: currentColor;
          margin: 15px auto;
          opacity: 0.5;
        }

        .preview-details {
          margin: 20px 0;
          line-height: 2;
          font-size: 16px;
        }

        .preview-message {
          font-style: italic;
          line-height: 1.8;
          margin: 15px auto;
          max-width: 400px;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .preview-host {
          font-family: Georgia, serif;
          font-size: 22px;
          font-weight: bold;
          margin-top: 15px;
        }

        .preview-footer {
          margin-top: 25px;
          font-size: 12px;
          letter-spacing: 3px;
        }

        .romantic-design .preview-icon {
          animation: previewFloat 2s ease-in-out infinite;
        }

        .celebration-design .preview-icon {
          animation: previewBounce 1.5s ease-in-out infinite;
        }

        @keyframes previewFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes previewBounce {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(8deg); }
        }

        @media (max-width: 600px) {
          .invitation-form {
            padding: 20px;
          }

          .create-invitation h1 {
            font-size: 32px;
          }

          .step-indicator {
            gap: 20px;
          }

          .invitation-preview {
            padding: 35px 18px;
            min-height: 550px;
          }

          .preview-title {
            font-size: 29px;
          }
        }

        @media print {
          body * {
            visibility: hidden;
          }

          .invitation-preview,
          .invitation-preview * {
            visibility: visible;
          }

          .invitation-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            max-width: none;
            min-height: 95vh;
            box-shadow: none;
          }
        }
      `}</style>

      <div className="container py-5">

        <div className="text-center mb-5">
          <p className="small-heading">CREATE SOMETHING SPECIAL</p>

          <h1>
            {editId ? 'Edit Your Invitation' : 'Create Your Invitation'}
          </h1>

          <p>Let's make your special occasion memorable.</p>
        </div>

        {/* STEP INDICATOR */}

        <div className="step-indicator mb-5">

          <div className={`step ${currentStep >= 1 ? 'active' : ''}`}>
            <span>1</span>
            <p>Event</p>
          </div>

          <div className={`step ${currentStep >= 2 ? 'active' : ''}`}>
            <span>2</span>
            <p>Details</p>
          </div>

          <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
            <span>3</span>
            <p>Design</p>
          </div>

          <div className={`step ${currentStep >= 4 ? 'active' : ''}`}>
            <span>4</span>
            <p>Preview</p>
          </div>

        </div>

        <div className="invitation-form">

          {/* STEP 1: EVENT */}

          {currentStep === 1 && (
            <>
              <h3>What is your occasion?</h3>
              <p>Select the event for your invitation.</p>

              <div className="row g-3 mt-3">

                {events.map((event) => (
                  <div className="col-md-4 col-6" key={event.name}>

                    <div
                      className={`event-card ${
                        eventType === event.name ? 'selected' : ''
                      }`}
                      onClick={() => setEventType(event.name)}
                    >
                      <span>{event.icon}</span>
                      <h5>{event.name}</h5>
                    </div>

                  </div>
                ))}

              </div>

              <div className="mt-4">
                <label className="form-label">Invitation Title</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Example: Our Wedding Day"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                />
              </div>

              <div className="text-end mt-4">

                <button
                  className="create-next-btn"
                  disabled={!eventType || !eventTitle.trim()}
                  onClick={() => setCurrentStep(2)}
                >
                  Continue →
                </button>

              </div>
            </>
          )}

          {/* STEP 2: DETAILS */}

          {currentStep === 2 && (
            <>
              <h3>Event Details</h3>
              <p>Enter the details of your special occasion.</p>

              <div className="mt-4">
                <label className="form-label">Host Name</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter host name"
                  value={hostName}
                  onChange={(e) => setHostName(e.target.value)}
                />
              </div>

              <div className="row mt-3">

                <div className="col-md-6 mb-3">
                  <label className="form-label">Event Date</label>

                  <input
                    type="date"
                    className="form-control"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Event Time</label>

                  <input
                    type="time"
                    className="form-control"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                  />
                </div>

              </div>

              <div className="mb-3">
                <label className="form-label">Venue</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter event location"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Invitation Message</label>

                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Write a beautiful invitation message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="d-flex justify-content-between mt-4">

                <button
                  className="create-next-btn"
                  onClick={() => setCurrentStep(1)}
                >
                  ← Back
                </button>

                <button
                  className="create-next-btn"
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

          {/* STEP 3: DESIGN */}

          {currentStep === 3 && (
            <>
              <h3>Choose Your Invitation Design</h3>
              <p>Select a design for your special occasion.</p>

              <div className="row g-4 mt-3">

                {designs.map((design) => (
                  <div className="col-md-6" key={design.name}>

                    <div
                      className={`design-card ${
                        selectedDesign === design.name ? 'selected' : ''
                      }`}
                      onClick={() => setSelectedDesign(design.name)}
                    >

                      <div className={`design-preview ${design.className}`}>
                        <span>{design.icon}</span>
                        <h4>{eventTitle || 'Your Invitation'}</h4>
                        <p>You are invited!</p>
                      </div>

                      <div className="design-info">
                        <div>
                          <h5>{design.name}</h5>
                          <p>{design.description}</p>
                        </div>

                        <span className="design-type">
                          {design.type}
                        </span>
                      </div>

                      {selectedDesign === design.name && (
                        <p className="selected-text">✓ Selected</p>
                      )}

                    </div>

                  </div>
                ))}

              </div>

              <div className="d-flex justify-content-between mt-4">

                <button
                  className="create-next-btn"
                  onClick={() => setCurrentStep(2)}
                >
                  ← Back
                </button>

                <button
                  className="create-next-btn"
                  disabled={!selectedDesign}
                  onClick={() => setCurrentStep(4)}
                >
                  Continue →
                </button>

              </div>
            </>
          )}

          {/* STEP 4: PREVIEW */}

          {currentStep === 4 && (
            <>
              <div className="text-center">
                <h3>Your Invitation Preview</h3>
                <p>This is how your invitation will look!</p>
              </div>

              <div
                className={`invitation-preview ${
                  selectedDesignData?.className || 'classic-design'
                }`}
              >

                <p className="preview-top">YOU ARE INVITED</p>

                <div className="preview-icon">
                  {selectedEvent?.icon}
                </div>

                <h2 className="preview-title">{eventTitle}</h2>

                <p className="preview-subtitle">
                  Join us to celebrate our special occasion
                </p>

                <div className="preview-divider"></div>

                <p className="preview-message">{message}</p>

                <div className="preview-details">
                  <p>📅 {formattedDate}</p>
                  <p>🕒 {formattedTime}</p>
                  <p>📍 {venue}</p>
                </div>

                <div className="preview-divider"></div>

                <p>With love and best wishes,</p>

                <p className="preview-host">{hostName}</p>

                <p className="preview-footer">
                  {eventType.toUpperCase()} CELEBRATION
                </p>

              </div>

              <div className="text-center mt-4">
                <p>
                  Selected Design: <strong>{selectedDesign}</strong>
                </p>

                <p>
                  Design Type: <strong>{selectedDesignData?.type}</strong>
                </p>
              </div>

              <div className="d-flex justify-content-between mt-4 flex-wrap gap-2">

                <button
                  className="create-next-btn"
                  onClick={() => setCurrentStep(3)}
                >
                  ← Back to Design
                </button>

                <div>

                  <button
                    className="create-next-btn me-2"
                    onClick={handleSaveInvitation}
                    disabled={isSaving || isSaved}
                  >
                    {isSaving
                      ? 'Saving...'
                      : isSaved
                        ? '❤️ Invitation Saved'
                        : editId
                          ? '✏️ Update Invitation'
                          : '❤️ Save Invitation'}
                  </button>

                  <button
                    className="create-next-btn"
                    onClick={() => window.print()}
                  >
                    🖨 Print Invitation
                  </button>

                </div>

              </div>

              {saveMessage && (
                <p className="text-center mt-3 fw-bold">
                  {saveMessage}
                </p>
              )}

            </>
          )}

        </div>
      </div>

    </div>
  )
}

export default CreateInvitation

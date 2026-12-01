
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function MyInvitations() {

  const navigate = useNavigate()

  const [invitations, setInvitations] = useState([])
  const [loading, setLoading] = useState(true)
  const [previewInvitation, setPreviewInvitation] = useState(null)

  const API_URL = 'https://invitly-server.onrender.com/invitations'

  const navy = '#14243A'
  const champagne = '#F5E8CF'
  const ivory = '#FFFDF8'
  const gold = '#D6B879'

  // Theme designs – these match CreateInvitation.jsx
  const themes = {
    Classic: {
      background: '#FFFDF8',
      color: '#14243A',
      border: '8px double #B89A69',
      accent: '#B89A69',
      subtitle: '#526074',
      font: 'Georgia, serif',
      icon: '🤍',
      decoration: '✦'
    },

    Floral: {
      background: '#F8F1E8',
      color: '#53634D',
      border: '2px solid #C7B99B',
      accent: '#B68A82',
      subtitle: '#68745F',
      font: 'Georgia, serif',
      icon: '🌸',
      decoration: '❀'
    },

    Romantic: {
      background: 'linear-gradient(145deg, #FFF5F5, #F4DDE4)',
      color: '#793D56',
      border: '7px solid #E5B8C5',
      accent: '#B76F88',
      subtitle: '#875D6D',
      font: 'Georgia, serif',
      icon: '💕',
      decoration: '♡'
    },

    Celebration: {
      background: '#14243A',
      color: '#F5E8CF',
      border: '7px solid #D6B879',
      accent: '#D6B879',
      subtitle: '#E5D6B9',
      font: 'Georgia, serif',
      icon: '🎉',
      decoration: '✧'
    }
  }

  // Get the correct theme
  const getTheme = (designName) => {
    return themes[designName] || themes.Classic
  }

  // Get all saved invitations
  const getInvitations = async () => {

    try {
      const response = await axios.get(API_URL)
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

  // Delete invitation
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this invitation?'
    )

    if (confirmDelete) {

      try {

        await axios.delete(`${API_URL}/${id}`)

        setInvitations((previous) =>
          previous.filter((item) => item.id !== id)
        )

        if (previewInvitation?.id === id) {
          setPreviewInvitation(null)
        }

        alert('Invitation deleted successfully!')

      } catch (error) {
        console.log(error)
        alert('Unable to delete invitation.')
      }

    }

  }

  // Format date
  const formatDate = (date) => {

    if (!date) return ''

    return new Date(date + 'T00:00:00').toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })

  }

  // Format time
  const formatTime = (time) => {

    if (!time) return ''

    return new Date('2000-01-01T' + time).toLocaleTimeString('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })

  }

  // Make text safe before placing it in the print document
  const escapeHtml = (value) => {

    return String(value || '').replace(/[&<>"']/g, (character) => {

      const characters = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }

      return characters[character]

    })

  }

  // Print or download PDF using the selected theme
  const handlePrint = (item) => {

    const theme = getTheme(item.selectedDesign)

    const printWindow = window.open('', '_blank')

    if (!printWindow) {
      alert('Please allow pop-ups to print or download your invitation.')
      return
    }

    const themeBackground = theme.background
    const themeColor = theme.color
    const themeBorder = theme.border
    const themeAccent = theme.accent
    const themeSubtitle = theme.subtitle
    const themeFont = theme.font

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${escapeHtml(item.eventTitle)} - INVITELY</title>

        <style>
          * {
            box-sizing: border-box;
          }

          body {
            margin: 0;
            padding: 30px;
            background: #f3f0e9;
            font-family: ${themeFont};
          }

          .invitation {
            max-width: 650px;
            min-height: 700px;
            margin: 20px auto;
            padding: 55px 35px;
            text-align: center;
            background: ${themeBackground};
            color: ${themeColor};
            border: ${themeBorder};
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow-wrap: anywhere;
          }

          .logo {
            color: ${themeAccent};
            letter-spacing: 5px;
            font-size: 12px;
            font-weight: bold;
          }

          .icon {
            font-size: 55px;
            margin: 20px 0;
          }

          h1 {
            font-size: 38px;
            font-weight: normal;
            margin: 10px 0;
          }

          .subtitle {
            color: ${themeSubtitle};
            font-size: 17px;
          }

          .divider {
            width: 90px;
            height: 1px;
            background: ${themeAccent};
            margin: 20px auto;
          }

          .message {
            color: ${themeSubtitle};
            font-size: 16px;
            line-height: 1.8;
            max-width: 430px;
            white-space: pre-wrap;
          }

          .details {
            margin: 20px 0;
            line-height: 2;
            font-size: 15px;
          }

          .host {
            font-size: 23px;
            margin-top: 8px;
          }

          .footer {
            margin-top: 30px;
            color: ${themeAccent};
            letter-spacing: 3px;
            font-size: 12px;
          }

          @media print {
            @page {
              size: A4;
              margin: 10mm;
            }

            body {
              padding: 0;
              background: white;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }

            .invitation {
              width: 100%;
              max-width: none;
              min-height: 260mm;
              margin: 0 auto;
              break-inside: avoid;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
          }
        </style>
      </head>

      <body>

        <div class="invitation">

          <p class="logo">I N V I T E L Y</p>

          <div class="icon">${escapeHtml(theme.icon)}</div>

          <h1>${escapeHtml(item.eventTitle)}</h1>

          <p class="subtitle">You are invited to celebrate</p>

          <div class="divider"></div>

          <p class="message">${escapeHtml(item.message)}</p>

          <div class="details">
            <p>📅 ${escapeHtml(formatDate(item.eventDate))}</p>
            <p>🕒 ${escapeHtml(formatTime(item.eventTime))}</p>
            <p>📍 ${escapeHtml(item.venue)}</p>
          </div>

          <div class="divider"></div>

          <p>With love and best wishes,</p>

          <h2 class="host">${escapeHtml(item.hostName)}</h2>

          <p class="footer">
            ${escapeHtml(item.eventType?.toUpperCase())} CELEBRATION
          </p>

          <p style="color:${themeAccent};font-size:24px;">
            ${escapeHtml(theme.decoration)}
          </p>

        </div>

        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print()
            }, 500)
          }
        </script>

      </body>
      </html>
    `)

    printWindow.document.close()

  }

  return (

    <div
      className="container-fluid py-5"
      style={{
        minHeight: '100vh',
        backgroundColor: ivory,
        color: navy
      }}
    >

      <div className="container">

        {/* PAGE HEADING */}

        <div className="text-center mb-5">

          <p
            style={{
              color: '#B89A69',
              letterSpacing: '4px',
              fontSize: '12px',
              fontWeight: '600'
            }}
          >
            YOUR SPECIAL MOMENTS
          </p>

          <h1
            style={{
              fontFamily: 'Georgia, serif',
              color: navy,
              fontWeight: '500'
            }}
          >
            My Invitations
          </h1>

          <p style={{ color: '#68717D' }}>
            All your beautiful invitations in one place.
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

        {/* LOADING */}

        {loading ? (

          <div className="text-center py-5">

            <div
              className="spinner-border"
              style={{ color: navy }}
            />

            <p className="mt-3" style={{ color: '#68717D' }}>
              Loading your invitations...
            </p>

          </div>

        ) : invitations.length === 0 ? (

          /* EMPTY STATE */

          <div
            className="text-center mx-auto p-5"
            style={{
              maxWidth: '650px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #EAE5DA',
              borderRadius: '6px'
            }}
          >

            <div style={{ fontSize: '55px' }}>
              💌
            </div>

            <h3
              className="mt-3"
              style={{
                fontFamily: 'Georgia, serif',
                color: navy
              }}
            >
              No Invitations Yet
            </h3>

            <p style={{ color: '#68717D' }}>
              You haven't created any invitations yet.
              Start creating your first beautiful invitation!
            </p>

            <button
              className="btn mt-3"
              style={{
                backgroundColor: navy,
                color: ivory,
                padding: '11px 25px'
              }}
              onClick={() => navigate('/create')}
            >
              + Create Invitation
            </button>

          </div>

        ) : (

          /* INVITATION CARDS */

          <div className="row g-4">

            {invitations.map((item) => {

              const theme = getTheme(item.selectedDesign)

              return (

                <div
                  className="col-md-6 col-lg-4"
                  key={item.id}
                >

                  <div
                    className="h-100 d-flex flex-column"
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #EAE5DA',
                      borderRadius: '5px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 15px rgba(20,36,58,0.05)'
                    }}
                  >

                    {/* THEME HEADER */}

                    <div
                      className="text-center d-flex flex-column align-items-center justify-content-center"
                      style={{
                        minHeight: '205px',
                        padding: '25px 15px',
                        background: theme.background,
                        color: theme.color,
                        borderBottom: '1px solid #EAE5DA',
                        fontFamily: theme.font
                      }}
                    >

                      <p
                        style={{
                          color: theme.accent,
                          letterSpacing: '4px',
                          fontSize: '11px'
                        }}
                      >
                        INVITELY
                      </p>

                      <div style={{ fontSize: '38px' }}>
                        {theme.icon}
                      </div>

                      <h3
                        className="mt-2"
                        style={{
                          fontSize: '25px',
                          fontWeight: 'normal',
                          overflowWrap: 'anywhere'
                        }}
                      >
                        {item.eventTitle}
                      </h3>

                      <p
                        className="mb-0"
                        style={{
                          color: theme.subtitle,
                          textTransform: 'capitalize'
                        }}
                      >
                        {item.eventType}
                      </p>

                      <div
                        className="mt-2"
                        style={{ color: theme.accent }}
                      >
                        {theme.decoration}
                      </div>

                    </div>

                    {/* INVITATION INFORMATION */}

                    <div className="p-4 d-flex flex-column flex-grow-1">

                      <div className="mb-3">

                        <h6
                          style={{
                            color: navy,
                            fontWeight: '600'
                          }}
                        >
                          Hosted by {item.hostName}
                        </h6>

                        <p
                          className="mb-2"
                          style={{ color: '#68717D', fontSize: '14px' }}
                        >
                          📅 {formatDate(item.eventDate)}
                        </p>

                        <p
                          className="mb-2"
                          style={{ color: '#68717D', fontSize: '14px' }}
                        >
                          🕒 {formatTime(item.eventTime)}
                        </p>

                        <p
                          className="mb-2"
                          style={{ color: '#68717D', fontSize: '14px' }}
                        >
                          📍 {item.venue}
                        </p>

                      </div>

                      <p
                        className="mb-3"
                        style={{
                          color: '#68717D',
                          fontSize: '14px',
                          lineHeight: '1.6'
                        }}
                      >
                        {item.message}
                      </p>

                      <div className="mt-auto">

                        <span
                          className="badge mb-3"
                          style={{
                            backgroundColor: champagne,
                            color: navy,
                            padding: '8px 12px',
                            fontWeight: '500'
                          }}
                        >
                          {item.selectedDesign || 'Classic'} Theme
                        </span>

                        {/* PREVIEW AND PRINT */}

                        <div className="d-flex flex-wrap gap-2">

                          <button
                            className="btn btn-sm flex-fill"
                            style={{
                              backgroundColor:'#3d7cac' ,
                              color: "#f9f9f9",
                              border: '1px solid #98bfdc'
                            }}
                            onClick={() => setPreviewInvitation(item)}
                          >
                            👁 Preview
                          </button>

                          <button
                            className="btn btn-sm flex-fill"
                            style={{
                              backgroundColor: '#34465B',
                              color: ivory
                            }}
                            onClick={() => handlePrint(item)}
                          >
                            🖨 Print
                          </button>

                        </div>

                        <button
                          className="btn btn-sm w-100 mt-2"
                          style={{
                            backgroundColor: '#34465B',
                            color: 'white'
                          }}
                          onClick={() => handlePrint(item)}
                        >
                          ⬇ Download PDF
                        </button>

                        {/* EDIT AND DELETE */}

                        <div className="d-flex gap-2 mt-2">

                          <button
                            className="btn btn-sm flex-fill"
                            style={{
                              backgroundColor: '#34465B',
                              color:'#ffffff' ,
                              border: '1px solid #020815'
                            }}
                            onClick={() => navigate(`/edit/${item.id}`)}
                          >
                            ✏️ Edit
                          </button>

                          <button
                            className="btn btn-sm flex-fill"
                            style={{
                              backgroundColor: '#b6130a',
                              color: '#ffe5e2',
                              border: '1px solid #E5C8C1'
                            }}
                            onClick={() => handleDelete(item.id)}
                          >
                            🗑 Delete
                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              )

            })}

          </div>

        )}

      </div>

      {/* PREVIEW MODAL */}

      {previewInvitation && (() => {

        const theme = getTheme(previewInvitation.selectedDesign)

        return (

          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            onClick={() => setPreviewInvitation(null)}
            style={{
              backgroundColor: 'rgba(10,20,35,0.75)',
              zIndex: 9999,
              padding: '15px',
              overflowY: 'auto'
            }}
          >

            <div
              className="position-relative my-auto"
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '620px',
                background: theme.background,
                color: theme.color,
                border: theme.border,
                padding: '45px 25px',
                textAlign: 'center',
                fontFamily: theme.font,
                overflowWrap: 'anywhere'
              }}
            >

              {/* CLOSE BUTTON */}

              <button
                onClick={() => setPreviewInvitation(null)}
                className="position-absolute top-0 end-0 m-2"
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: theme.color,
                  fontSize: '27px',
                  cursor: 'pointer'
                }}
              >
                ×
              </button>

              <p
                style={{
                  color: theme.accent,
                  letterSpacing: '5px',
                  fontSize: '12px'
                }}
              >
                INVITELY
              </p>

              <div style={{ fontSize: '55px', margin: '15px 0' }}>
                {theme.icon}
              </div>

              <h1
                style={{
                  fontSize: '36px',
                  fontWeight: 'normal'
                }}
              >
                {previewInvitation.eventTitle}
              </h1>

              <p style={{ color: theme.subtitle, fontSize: '17px' }}>
                You are invited to celebrate
              </p>

              <div
                className="mx-auto my-4"
                style={{
                  width: '90px',
                  height: '1px',
                  backgroundColor: theme.accent
                }}
              />

              <p
                style={{
                  color: theme.subtitle,
                  lineHeight: '1.8',
                  whiteSpace: 'pre-wrap'
                }}
              >
                {previewInvitation.message}
              </p>

              <div
                className="my-4"
                style={{
                  color: theme.color,
                  lineHeight: '2'
                }}
              >

                <p>📅 {formatDate(previewInvitation.eventDate)}</p>
                <p>🕒 {formatTime(previewInvitation.eventTime)}</p>
                <p>📍 {previewInvitation.venue}</p>

              </div>

              <div
                className="mx-auto my-4"
                style={{
                  width: '90px',
                  height: '1px',
                  backgroundColor: theme.accent
                }}
              />

              <p style={{ color: theme.subtitle }}>
                With love and best wishes,
              </p>

              <h3>{previewInvitation.hostName}</h3>

              <p
                className="mt-4"
                style={{
                  color: theme.accent,
                  fontSize: '12px',
                  letterSpacing: '3px'
                }}
              >
                {previewInvitation.eventType?.toUpperCase()} CELEBRATION
              </p>

              <p
                style={{
                  color: theme.accent,
                  fontSize: '25px'
                }}
              >
                {theme.decoration}
              </p>

              <button
                className="btn mt-3"
                style={{
                  backgroundColor: navy,
                  color: ivory,
                  padding: '11px 25px'
                }}
                onClick={() => handlePrint(previewInvitation)}
              >
                ⬇ Download PDF
              </button>

            </div>

          </div>

        )

      })()}

    </div>

  )

}

export default MyInvitations

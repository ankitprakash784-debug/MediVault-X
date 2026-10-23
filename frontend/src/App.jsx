
import { useState } from 'react'
import './App.css'
import PatientDashboard from './PatientDashboard.jsx'
function App() {
  const [medicalId, setMedicalId] = useState('MID1001')
  const [mobile, setMobile] = useState('')
  const [error, setError] = useState('')
  const [otpRequested, setOtpRequested] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)

  function handleRequestOtp(event) {
    event.preventDefault()
    setError('')

    if (!medicalId.trim()) {
      setError('Please enter your Medical ID.')
      return
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    setOtpRequested(true)
    setShowDashboard(true)
  }

if (showDashboard) {
  return (
    <PatientDashboard
      onSignOut={() => setShowDashboard(false)}
    />
  )
}if (showDashboard) {
  return (
    <PatientDashboard
      onSignOut={() => setShowDashboard(false)}
    />
  )
}

  return (
    <main className="login-page">
      <header className="topbar">
        <a className="brand" href="/" aria-label="MediVault X home">
          <span className="brand-icon">M+</span>
          <span>
            <strong>MediVault <span className="brand-x">X</span></strong>
            <small>SECURE HEALTHCARE ACCESS</small>
          </span>
        </a>

        <div className="security-label">
          <span className="status-dot" />
          Privacy-first platform
        </div>
      </header>

      <section className="login-layout">
        <div className="welcome-panel">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            YOUR HEALTH. YOUR PRIVACY.
          </div>

          <h1>
            Healthcare access,
            <br />
            <span>reimagined securely.</span>
          </h1>

          <p className="welcome-copy">
            Your medical records deserve more than a password.
            Experience healthcare access designed around privacy,
            verified identity, and protected patient data.
          </p>

          <div className="trust-list">
            <div className="trust-item">
              <span className="trust-icon">✓</span>
              <div>
                <strong>Patient-first privacy</strong>
                <p>Your records stay protected.</p>
              </div>
            </div>

            <div className="trust-item">
              <span className="trust-icon">⌘</span>
              <div>
                <strong>Verified access</strong>
                <p>Authentication and authorization matter.</p>
              </div>
            </div>

            <div className="trust-item">
              <span className="trust-icon">↗</span>
              <div>
                <strong>Transparent security</strong>
                <p>Access decisions can be audited.</p>
              </div>
            </div>
          </div>

          <div className="privacy-note">
            <span className="privacy-symbol">✳</span>
            <p>
              <strong>Built around patient privacy</strong>
              <br />
              Designed to demonstrate protection against
              Broken Object Level Authorization (BOLA).
            </p>
          </div>
        </div>

        <div className="login-card">
          <div className="card-symbol">
            <svg
              viewBox="0 0 48 48"
              width="34"
              height="34"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="8"
                y="20"
                width="32"
                height="23"
                rx="6"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path
                d="M15 20v-6a9 9 0 0 1 18 0v6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M24 28v7"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {!otpRequested ? (
            <>
              <div className="card-heading">
                <span className="form-step">PATIENT PORTAL · STEP 01</span>
                <h2>Welcome back</h2>
                <p>Enter your registered details to continue.</p>
              </div>

              <form onSubmit={handleRequestOtp} noValidate>
                <label htmlFor="medicalId">Medical ID</label>
                <input
                  id="medicalId"
                  type="text"
                  placeholder="Enter your Medical ID"
                  value={medicalId}
                  onChange={(event) => setMedicalId(event.target.value)}
                  autoComplete="off"
                />

                <label htmlFor="mobile">Registered mobile number</label>
                <div className="mobile-input">
                  <span>+91</span>
                  <input
                    id="mobile"
                    type="tel"
                    inputMode="numeric"
                    placeholder="10-digit mobile number"
                    value={mobile}
                    onChange={(event) =>
                      setMobile(event.target.value.replace(/\D/g, '').slice(0, 10))
                    }
                    autoComplete="tel-national"
                  />
                </div>

                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}

                <button className="primary-button" type="submit">
                  Request OTP <span aria-hidden="true">→</span>
                </button>
              </form>

              <div className="form-divider">
                <span />
                <small>SECURE SIGN-IN</small>
                <span />
              </div>

              <p className="demo-notice">
                <span>ⓘ</span>
                Frontend demonstration only. No OTP is sent yet.
              </p>
            </>
          ) : (
            <div className="otp-placeholder" role="status">
              <span className="form-step">REQUEST VALIDATED</span>
              <h2>Ready for verification</h2>
              <p>
                Your form passed local validation. OTP delivery and
                verification are not connected to a backend yet.
              </p>
              <button
                className="primary-button"
                type="button"
                onClick={() => setOtpRequested(false)}
              >
                Back to sign in <span aria-hidden="true">←</span>
              </button>
            </div>
          )}

          <div className="card-footer">
            <span>🔒</span>
            <span>Never share your medical credentials with anyone.</span>
          </div>
        </div>
      </section>

      <footer className="page-footer">
        <span>© 2026 MediVault X · Hackathon demonstration</span>
        <span>SECURE RECORDS. TRUSTED ACCESS. PROTECTED PRIVACY.</span>
      </footer>
    </main>
  )
}

export default App

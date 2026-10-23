
import { useState } from 'react'
import './PatientDashboard.css'

const demoPatient = {
  name: 'Alex Morgan',
  patientId: 'DEMO-1042',
  bloodGroup: 'O+',
  lastVisit: '18 Oct 2026',
}

const records = [
  { name: 'Complete Blood Count', type: 'Laboratory report', date: '18 Oct 2026' },
  { name: 'General Health Assessment', type: 'Clinical report', date: '12 Oct 2026' },
  { name: 'Annual Wellness Summary', type: 'Health summary', date: '02 Oct 2026' },
]

const prescriptions = [
  { name: 'Demo Medication A', details: 'Sample prescription · 5 days', date: '18 Oct 2026' },
  { name: 'Demo Medication B', details: 'Sample prescription · 3 days', date: '12 Oct 2026' },
]

const visits = [
  { clinic: 'Demo General Clinic', doctor: 'Dr. Taylor (synthetic)', date: '18 Oct 2026', reason: 'Routine check-up' },
  { clinic: 'Demo Wellness Centre', doctor: 'Dr. Jordan (synthetic)', date: '12 Oct 2026', reason: 'Wellness review' },
]

function PatientDashboard({ onSignOut }) {
  const [activeSection, setActiveSection] = useState('overview')
  const [requesterId, setRequesterId] = useState('PAT-DEMO-1001')
  const [recordOwnerId, setRecordOwnerId] = useState('PAT-DEMO-2002')
  const [simulationRun, setSimulationRun] = useState(false)
  const requestValid =
    requesterId.trim() !== '' && recordOwnerId.trim() !== ''

  const accessAllowed =
    requestValid &&
    requesterId.trim().toLowerCase() ===
      recordOwnerId.trim().toLowerCase()


  return (
    <main className="dashboard-page">
      <header className="dashboard-topbar">
        <a className="dashboard-brand" href="#overview" aria-label="MediVault X home">
          <span className="dashboard-logo">M+</span>
          <span>
            <strong>MediVault <b>X</b></strong>
            <small>SECURE HEALTHCARE ACCESS</small>
          </span>
        </a>

        <div className="dashboard-topbar-actions">
          <div className="demo-badge">
            <span />
            SYNTHETIC DEMO
          </div>

          <button
            className="sign-out-button"
            type="button"
            onClick={onSignOut}
          >
            Sign Out ↗
          </button>
        </div>
      </header>

      <div className="dashboard-shell">
        <aside className="dashboard-sidebar">
          <p className="sidebar-label">PATIENT WORKSPACE</p>

         <nav aria-label="Patient navigation">
  <a
    className={`nav-item ${activeSection === 'overview' ? 'active' : ''}`}
    href="#overview"
    onClick={() => setActiveSection('overview')}
  >
    ◈ <span>Overview</span>
  </a>

  <a
    className={`nav-item ${activeSection === 'profile' ? 'active' : ''}`}
    href="#patient-profile"
    onClick={() => setActiveSection('profile')}
  >
    ◉ <span>Patient Profile</span>
  </a>

  <a
    className={`nav-item ${activeSection === 'records' ? 'active' : ''}`}
    href="#records"
    onClick={() => setActiveSection('records')}
  >
    ▤ <span>Medical Records</span>
  </a>

  <a
    className={`nav-item ${activeSection === 'prescriptions' ? 'active' : ''}`}
    href="#prescriptions"
    onClick={() => setActiveSection('prescriptions')}
  >
    ℞ <span>Prescriptions</span>
  </a>

  <a
    className={`nav-item ${activeSection === 'visits' ? 'active' : ''}`}
    href="#visits"
    onClick={() => setActiveSection('visits')}
  >
    ◷ <span>Visit History</span>
  </a>

  <a
    className={`nav-item ${activeSection === 'access-history' ? 'active' : ''}`}
    href="#access-history"
    onClick={() => setActiveSection('access-history')}
  >
    ⌁ <span>Access History</span>
  </a>

  <a
    className={`nav-item security-nav ${activeSection === 'security-lab' ? 'active' : ''}`}
    href="#security-lab"
    onClick={() => setActiveSection('security-lab')}
  >
    ⬡ <span>Security Lab</span>
  </a>
</nav>

          <div className="sidebar-security-note">
            <span>⬡</span>
            <strong>Privacy matters</strong>
            <p>Access must be authorized for every protected record.</p>
          </div>
        </aside>

        <section className="dashboard-content" id="overview">
          <div className="dashboard-heading">
            <div>
              <p className="dashboard-eyebrow">PATIENT WORKSPACE / OVERVIEW</p>
              <h1>Good day, {demoPatient.name}</h1>
              <p className="dashboard-subtitle">
                Your health information, organized with privacy in mind.
              </p>
            </div>
            <span className="demo-watermark">DEMO DATA ONLY</span>
          </div>

          <div className="notice-banner">
            <span>ⓘ</span>
            <p>
              <strong>Demonstration mode.</strong> All patient details and medical
              entries below are synthetic examples, not real medical records.
            </p>
          </div>


{activeSection === 'profile' ? (
  <section className="data-panel patient-profile-page" id="patient-profile">
    <div className="section-heading compact-heading">
      <div>
        <h2>Patient Profile</h2>
        <p>View your personal details and health information.</p>
      </div>
      <span className="pending-chip">DEMO PROFILE</span>
    </div>

    <div className="profile-card" aria-label="Demo patient profile">
      <div className="profile-avatar">AM</div>
      <div className="profile-details">
        <span className="profile-label">PATIENT INFORMATION</span>
        <h2>{demoPatient.name}</h2>
        <p>Demo Patient ID: {demoPatient.patientId}</p>
      </div>
      <div className="profile-meta">
        <span>Blood group</span>
        <strong>{demoPatient.bloodGroup}</strong>
      </div>
      <div className="profile-meta">
        <span>Last demo visit</span>
        <strong>{demoPatient.lastVisit}</strong>
      </div>
    </div>

    <div className="dashboard-two-column">
      <div className="data-panel">
        <h3>Personal Information</h3>
        <div className="list-row">
          <div>
            <small>Full Name</small>
            <strong>{demoPatient.name}</strong>
          </div>
        </div>
        <div className="list-row">
          <div>
            <small>Patient Identification Number</small>
            <strong>{demoPatient.patientId}</strong>
          </div>
        </div>
      </div>

      <div className="data-panel">
        <h3>Health Information</h3>
        <div className="list-row">
          <div>
            <small>Blood Group</small>
            <strong>{demoPatient.bloodGroup}</strong>
          </div>
        </div>
        <div className="list-row">
          <div>
            <small>Most Recent Visit</small>
            <strong>{demoPatient.lastVisit}</strong>
          </div>
        </div>
      </div>
    </div>

    <p className="simulation-note">
      Demonstration only. These details are synthetic examples, not real patient records.
    </p>
  </section>
) : (
  <section className="profile-card" aria-label="Demo patient profile">
    <div className="profile-avatar">AM</div>
    <div className="profile-details">
      <span className="profile-label">SYNTHETIC PATIENT PROFILE</span>
      <h2>{demoPatient.name}</h2>
      <p>Demo Patient ID: {demoPatient.patientId}</p>
    </div>
    <div className="profile-meta">
      <span>Blood group</span>
      <strong>{demoPatient.bloodGroup}</strong>
    </div>
    <div className="profile-meta">
      <span>Last demo visit</span>
      <strong>{demoPatient.lastVisit}</strong>
    </div>
  </section>
)}


          <div className="section-heading" id="records">
            <div>
              <h2>Medical records</h2>
              <p>Example reports available in this local demo.</p>
            </div>
            <span className="count-chip">{records.length} examples</span>
          </div>

          <div className="records-grid">
            {records.map((record) => (
              <article className="record-card" key={record.name}>
                <div className="record-icon">▤</div>
                <div className="record-status">Demo example</div>
                <h3>{record.name}</h3>
                <p>{record.type}</p>
                <div className="record-date">{record.date}</div>
              </article>
            ))}
          </div>

          <div className="dashboard-two-column">
            <section className="data-panel" id="prescriptions">
              <div className="section-heading compact-heading">
                <div>
                  <h2>Recent prescriptions</h2>
                  <p>Illustrative entries only.</p>
                </div>
              </div>

              {prescriptions.map((item) => (
                <article className="list-row" key={item.name}>
                  <span className="list-icon">℞</span>
                  <div>
                    <strong>{item.name}</strong>
                    <p>{item.details}</p>
                    <small>{item.date}</small>
                  </div>
                </article>
              ))}
            </section>

            <section className="data-panel" id="visits">
              <div className="section-heading compact-heading">
                <div>
                  <h2>Visit history</h2>
                  <p>Illustrative clinic visits.</p>
                </div>
              </div>

              {visits.map((visit) => (
                <article className="list-row" key={visit.clinic}>
                  <span className="list-icon">◷</span>
                  <div>
                    <strong>{visit.clinic}</strong>
                    <p>{visit.doctor} · {visit.reason}</p>
                    <small>{visit.date}</small>
                  </div>
                </article>
              ))}
            </section>
          </div>

          <section className="data-panel access-panel" id="access-history">
            <div className="section-heading compact-heading">
              <div>
                <h2>Access history</h2>
                <p>Backend audit events have not been connected yet.</p>
              </div>
              <span className="pending-chip">NOT CONNECTED</span>
            </div>

            <div className="empty-state">
              <span>⌁</span>
              <strong>No live audit events available</strong>
              <p>
                Actual access history will appear here when the backend provides it.
                No audit events are being fabricated in this demo.
              </p>
            </div>
          </section>
<section className="security-lab-card" id="security-lab">
  <div className="security-lab-icon">⬡</div>

  <div className="security-lab-copy">
    <span>CORE SECURITY FEATURE</span>
    <h2>Counterfactual Breach Rehearsal</h2>
    <p>
      Compare a simulated missing-authorization scenario with a protected
      access decision. These results are illustrative, not live security tests.
    </p>
    <small>
      Demo simulation only · Backend authorization testing pending
    </small>


<div className="authorization-request-form">
  <h3>Simulated Access Request</h3>
  <p>
    Change the synthetic IDs to explore the expected authorization decision.
  </p>

  <label htmlFor="requester-id">Requester Patient ID</label>
  <input
    id="requester-id"
    type="text"
    value={requesterId}
    onChange={(event) => {
      setRequesterId(event.target.value)
      setSimulationRun(false)
    }}
    placeholder="PAT-DEMO-1001"
  />

  <label htmlFor="record-owner-id">Requested Record Owner ID</label>
  <input
    id="record-owner-id"
    type="text"
    value={recordOwnerId}
    onChange={(event) => {
      setRecordOwnerId(event.target.value)
      setSimulationRun(false)
    }}
    placeholder="PAT-DEMO-2002"
  />

  <p className="simulation-note">
    Synthetic identifiers only. No medical records are accessed.
  </p>
</div>


    <div className="security-scenarios">
      <article className="scenario-card scenario-vulnerable">
        <span className="scenario-label">SCENARIO A</span>
        <h3>Missing authorization check</h3>
        <p>
          A simulated request attempts to access another synthetic patient's
          record without an object-level authorization check.
        </p>
        <div className="scenario-result result-warning">
          <span>!</span>
          Potential unauthorized access
        </div>
      </article>

      <article className="scenario-card scenario-protected">
        <span className="scenario-label">SCENARIO B</span>
        <h3>Authorization enforced</h3>
        <p>
          The expected secure behaviour is to deny access when the requester
          does not have permission to view the requested record.
        </p>
        <div className="scenario-result result-safe">
          <span>✓</span>
          Expected result: access denied
        </div>
      </article>
    </div>

<div className="simulation-controls">
<button
  type="button"
  className="run-simulation-btn"
onClick={() => {
  setSimulationRun(true)
  const panel = document.getElementById("simulation-results")
  if (panel) {
    panel.hidden = false
    panel.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    })
  }
}}

>
  Run Security Simulation <span>→</span>
</button>


  <p className="simulation-note">
    <span>ⓘ</span> Simulated results only · No backend test executed
  </p>


<div
  id="simulation-results"
  className="simulation-results"
  hidden={!simulationRun}
>
<div className="simulation-results-heading">
    <span className="simulation-status-dot" />
    FRONTEND SIMULATION RESULTS
  </div>

  <div className="simulation-request-details">
    <div>
      <span>Requester Patient ID</span>
      <strong>{requesterId.trim() || 'Not provided'}</strong>
    </div>

    <div>
      <span>Requested Record Owner ID</span>
      <strong>{recordOwnerId.trim() || 'Not provided'}</strong>
    </div>
  </div>

  {!requestValid ? (
    <div className="simulation-decision decision-invalid">
      <strong>INVALID REQUEST</strong>
      <p>Both synthetic patient identifiers are required.</p>
    </div>
  ) : accessAllowed ? (
    <div className="simulation-decision decision-allowed">
      <strong>SIMULATED RESULT: ALLOW</strong>
      <p>
        The identifiers match in this simplified demo rule. This is not
        proof of authorization in a real application.
      </p>
    </div>
  ) : (
    <div className="simulation-decision decision-denied">
      <strong>SIMULATED RESULT: DENY</strong>
      <p>
        The requester ID does not match the requested record owner ID.
        Access should be denied unless the backend confirms another valid
        authorization grant.
      </p>
    </div>
  )}

  <div className="simulation-audit-note">
    <strong>Authorization evidence</strong>
    <p>
      No backend request was sent. This result was calculated locally from
      synthetic identifiers and is not a live security test.
    </p>
  </div>
</div>

</div>

    <p className="security-disclaimer">
      Both scenarios describe expected behaviour. No real records are accessed
      and no backend security test has been executed.
    </p>

  </div>
</section>


          <footer className="dashboard-footer">
            MediVault X · Secure Records. Trusted Access. Protected Privacy.
            <span>Frontend demo · Backend integration pending</span>
          </footer>
        </section>
      </div>
    </main>
  )
}

export default PatientDashboard

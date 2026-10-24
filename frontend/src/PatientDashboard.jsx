import { useEffect, useState } from 'react';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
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
  const [requesterId, setRequesterId] = useState('101')
  const [recordOwnerId, setRecordOwnerId] = useState('102')
  const [simulationRun, setSimulationRun] = useState(false)
  const [auditEvents, setAuditEvents] = useState([])
  const [auditPage, setAuditPage] = useState(1)
  const AUDIT_PAGE_SIZE = 7
  const [auditLoading, setAuditLoading] = useState(false)
  const [auditError, setAuditError] = useState('')
  const [simulationResult, setSimulationResult] = useState(null)
  const [simulationError, setSimulationError] = useState('')
  const [simulationLoading, setSimulationLoading] = useState(false)
  const [medicalRecords, setMedicalRecords] = useState([])
  const [prescriptionsData, setPrescriptionsData] = useState([])
  const [recordsLoading, setRecordsLoading] = useState(false)
  const [prescriptionsLoading, setPrescriptionsLoading] = useState(false)
  const [recordsError, setRecordsError] = useState('')
  const [prescriptionsError, setPrescriptionsError] = useState('')
useEffect(() => {
  let isMounted = true

  async function loadAuditEvents() {
    setAuditLoading(true)
    setAuditError('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/security/audit-log`, {
        headers: {
          'X-Demo-Patient': '101',
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : 'Could not load audit history.'
        )
      }

      if (isMounted) {
        setAuditEvents(
          Array.isArray(data.events) ? [...data.events].reverse() : []
        )
      }
    } catch (error) {
      if (isMounted) {
        setAuditError(
          error instanceof Error
            ? error.message
            : 'Could not connect to the backend.'
        )
      }
    } finally {
      if (isMounted) {
        setAuditLoading(false)
      }
    }
  }

  loadAuditEvents()

  return () => {
    isMounted = false
  }
}, [])

useEffect(() => {
  let isMounted = true

  async function loadPatientData() {
    setRecordsLoading(true)
    setPrescriptionsLoading(true)
    setRecordsError('')
    setPrescriptionsError('')

    const headers = {
      'X-Demo-Patient': '101',
    }

    const requests = [
      {
        url: '/api/patients/101/records',
        setData: setMedicalRecords,
        setLoading: setRecordsLoading,
        setError: setRecordsError,
        key: 'records',
      },
      {
        url: '/api/patients/101/prescriptions',
        setData: setPrescriptionsData,
        setLoading: setPrescriptionsLoading,
        setError: setPrescriptionsError,
        key: 'prescriptions',
      },
    ]

    await Promise.all(
      requests.map(async (request) => {
        try {
          const response = await fetch(`${API_BASE_URL}${request.url}`, { headers })
          const data = await response.json()

          if (!response.ok) {
            throw new Error(
              typeof data.detail === 'string'
                ? data.detail
                : `Could not load ${request.key}.`
            )
          }

          if (isMounted) {
            setDataFromResponse(request, data)
          }
        } catch (error) {
          if (isMounted) {
            request.setError(
              error instanceof Error
                ? error.message
                : `Could not load ${request.key}.`
            )
          }
        } finally {
          if (isMounted) {
            request.setLoading(false)
          }
        }
      })
    )
  }

  function setDataFromResponse(request, data) {
    const items = data[request.key]
    request.setData(Array.isArray(items) ? items : [])
  }

  loadPatientData()

  return () => {
    isMounted = false
  }
}, [])

const auditTotalPages = Math.max(
  1,
  Math.ceil(auditEvents.length / AUDIT_PAGE_SIZE)
)

const paginatedAuditEvents = auditEvents.slice(
  (auditPage - 1) * AUDIT_PAGE_SIZE,
  auditPage * AUDIT_PAGE_SIZE
)
  const requestValid =
    requesterId.trim() !== '' && recordOwnerId.trim() !== ''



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
<section id="patient-profile" className="patient-profile-section">
  <div className="section-heading">
    <div>
      <h2>Patient Profile</h2>
      <p>Synthetic patient information for this demo.</p>
    </div>
  </div>

  <div className="profile-card" aria-label="Demo patient profile">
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
  </div>
</section>
          <div className="section-heading" id="records">
            <div>
              <h2>Medical records</h2>
              <p>Example reports available in this local demo.</p>
            </div>
            <span className="count-chip">{medicalRecords.length} records</span>
          </div>

          <div className="records-grid">
            {medicalRecords.map((record) => (
              <article className="record-card" key={record.record_id}>
                <div className="record-icon">▤</div>
                <div className="record-status">Demo example</div>
                <h3>{record.type}</h3>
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

              {prescriptionsData.map((item) => (
                <article className="list-row" key={item.prescription_id}>
                  <span className="list-icon">℞</span>
                  <div>
                    <strong>{item.medicine}</strong>
                    <p className="prescription-id">
  Prescription ID: {item.prescription_id}
</p>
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
      <h2>Access History</h2>
      <p>Actual backend audit events</p>
    </div>
    <span className="pending-chip">
      {auditLoading ? 'LOADING' : auditError ? 'ERROR' : 'CONNECTED'}
    </span>
  </div>

  {auditLoading ? (
    <div className="empty-state">
      <span>...</span>
      <strong>Loading access history</strong>
      <p>Fetching audit events from the backend.</p>
    </div>
  ) : auditError ? (
    <div className="empty-state" role="alert">
      <strong>Could not load access history</strong>
      <p>{auditError}</p>
    </div>
  ) : auditEvents.length === 0 ? (
    <div className="empty-state">
      <span>...</span>
      <strong>No audit events available</strong>
      <p>No backend audit events have been recorded yet.</p>
    </div>
  ) : (
   
<div className="audit-history-list">
  <div className="audit-history-summary">
    <div>
      <strong>Security audit trail</strong>
      <p>{auditEvents.length} recorded events · Synthetic demo</p>
    </div>
    <span className="audit-total">{auditEvents.length} events</span>
  </div>

  {paginatedAuditEvents.map((event, index) => (
    <article
      className="audit-event-row"
      key={`${event.timestamp}-${index}`}
    >
      <div
        className={`audit-event-indicator ${
          event.outcome === 'allowed' ? 'audit-indicator-allowed' : 'audit-indicator-denied'
        }`}
      >
        {event.outcome === 'allowed' ? '✓' : '!'}
      </div>

      <div className="audit-event-main">
        <div className="audit-event-title">
          <strong>{event.resource.replaceAll('-', ' ')}</strong>
          <span
            className={`audit-status ${
              event.outcome === 'allowed' ? 'audit-status-allowed' : 'audit-status-denied'
            }`}
          >
            {event.outcome?.toUpperCase() ?? 'UNKNOWN'}
          </span>
        </div>

        <p>
          Actor <strong>{event.actor_id}</strong>
          <span className="audit-separator">→</span>
          Requested patient <strong>{event.requested_patient_id}</strong>
        </p>

        <time dateTime={event.timestamp}>
          {event.timestamp
            ? new Date(event.timestamp).toLocaleString()
            : 'Time unavailable'}
        </time>
      </div>
    </article>
  ))}
</div>
  )}

<div className="audit-pagination">
  <button
    type="button"
    onClick={() => setAuditPage((page) => Math.max(1, page - 1))}
    disabled={auditPage === 1}
  >
    ← Previous
  </button>

  <span>
    Page {auditPage} of {auditTotalPages}
  </span>

  <button
    type="button"
    onClick={() =>
      setAuditPage((page) => Math.min(auditTotalPages, page + 1))
    }
    disabled={auditPage === auditTotalPages}
  >
    Next →
  </button>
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


onClick={async () => {
  setSimulationRun(true)
  setSimulationLoading(true)
  setSimulationError('')
  setSimulationResult(null)

  const panel = document.getElementById('simulation-results')
  if (panel) {
    panel.hidden = false
    panel.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    })
  }

  if (!requestValid) {
    setSimulationError('Both synthetic patient identifiers are required.')
    setSimulationLoading(false)
    return
  }

  try {
    const query = new URLSearchParams({
      requested_patient_id: recordOwnerId.trim(),
    })

    const response = await fetch(
  `${API_BASE_URL}/api/security/breach-rehearsal?${query.toString()}`,
  {
        headers: {
          'X-Demo-Patient': requesterId.trim(),
        },
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(
        typeof data.detail === 'string'
          ? data.detail
          : 'The backend could not complete the simulation.'
      )
    }

    setSimulationResult(data)
  } catch (error) {
    setSimulationError(
      error instanceof Error
        ? error.message
        : 'Could not connect to the backend.'
    )
  } finally {
    setSimulationLoading(false)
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
    {simulationLoading
      ? 'RUNNING BACKEND SIMULATION'
      : simulationError
        ? 'BACKEND SIMULATION ERROR'
        : 'BACKEND SIMULATION RESULTS'}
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

  {simulationLoading ? (
    <div className="simulation-decision">
      <strong>Loading...</strong>
      <p>Waiting for the backend response.</p>
    </div>
  ) : simulationError ? (
    <div className="simulation-decision decision-invalid" role="alert">
      <strong>REQUEST FAILED</strong>
      <p>{simulationError}</p>
    </div>
  ) : simulationResult ? (
    <>
      <div
        className={`simulation-decision ${
          simulationResult.protected_simulation?.allowed
            ? 'decision-allowed'
            : 'decision-denied'
        }`}
      >
        <strong>
          PROTECTED RESULT:{' '}
          {simulationResult.protected_simulation?.outcome?.toUpperCase() ??
            'UNKNOWN'}
        </strong>
        <p>{simulationResult.protected_simulation?.explanation}</p>
      </div>

      <div className="simulation-decision decision-denied">
        <strong>
          VULNERABLE MODEL:{' '}
          {simulationResult.vulnerable_simulation?.would_allow
            ? 'WOULD ALLOW'
            : 'WOULD DENY'}
        </strong>
        <p>{simulationResult.vulnerable_simulation?.explanation}</p>
      </div>

      <div className="simulation-audit-note">
        <strong>Backend authorization evidence</strong>
        <p>
          {simulationResult.is_counterfactual_demo &&
          simulationResult.uses_synthetic_data_only
            ? 'Backend response received. This is a counterfactual simulation using synthetic data only; it does not test a live healthcare system.'
            : 'Backend returned a response, but its demo metadata needs verification.'}
        </p>
      </div>
    </>
  ) : (
    <div className="simulation-decision">
      <strong>READY</strong>
      <p>Run the simulation to request a result from the backend.</p>
    </div>
  )}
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

from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_root_endpoint():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["project"] == "MediVault X"


def test_health_endpoint():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_patient_can_access_own_records():
    response = client.get(
        "/api/patients/101/records",
        headers={"X-Demo-Patient": "101"},
    )

    assert response.status_code == 200
    assert response.json()["patient_id"] == "101"


def test_patient_cannot_access_another_patients_records():
    response = client.get(
        "/api/patients/102/records",
        headers={"X-Demo-Patient": "101"},
    )

    assert response.status_code == 403
    assert "Access denied" in response.json()["detail"]


def test_missing_identity_is_rejected():
    response = client.get("/api/patients/101/records")

    assert response.status_code == 401


def test_patient_cannot_access_another_patients_prescriptions():
    response = client.get(
        "/api/patients/102/prescriptions",
        headers={"X-Demo-Patient": "101"},
    )

    assert response.status_code == 403


def test_denied_access_is_recorded_in_audit_log():
    import main

    main.AUDIT_LOG.clear()

    response = client.get(
        "/api/patients/102/records",
        headers={"X-Demo-Patient": "101"},
    )

    assert response.status_code == 403

    audit_response = client.get(
        "/api/security/audit-log",
        headers={"X-Demo-Patient": "101"},
    )

    assert audit_response.status_code == 200

    events = audit_response.json()["events"]
    assert len(events) == 1
    assert events[0]["actor_id"] == "101"
    assert events[0]["requested_patient_id"] == "102"
    assert events[0]["resource"] == "records"
    assert events[0]["outcome"] == "denied"
    assert "timestamp" in events[0]

def test_breach_rehearsal_denies_cross_patient_access():
    response = client.get(
        "/api/security/breach-rehearsal",
        params={"requested_patient_id": "102"},
        headers={"X-Demo-Patient": "101"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["vulnerable_simulation"]["would_allow"] is True
    assert data["protected_simulation"]["allowed"] is False
    assert data["protected_simulation"]["outcome"] == "denied"


def test_breach_rehearsal_allows_own_patient_access():
    response = client.get(
        "/api/security/breach-rehearsal",
        params={"requested_patient_id": "101"},
        headers={"X-Demo-Patient": "101"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["protected_simulation"]["allowed"] is True
    assert data["protected_simulation"]["outcome"] == "allowed"
